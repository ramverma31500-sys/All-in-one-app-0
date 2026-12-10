import bundledLibraryManifest from '../../public/music/library.json';
import { parseID3v2 } from '../services/audioMetadata';
import {
  getCachedAudioResponse,
  OFFLINE_MANIFEST_STORAGE_KEY,
} from '../services/offlineMusicCache';

export interface BundledTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  category: string;
  audioUrl: string;
  coverUrl?: string;
  duration: number;
}

export interface BundledLibraryManifestTrack {
  id: string;
  title: string;
  artist: string;
  album?: string;
  category: string;
  audioFile: string;
  coverImage?: string;
  duration?: number;
}

export interface BundledLibraryManifest {
  version?: number;
  categories?: string[];
  tracks?: BundledLibraryManifestTrack[];
}

/**
 * Vite eager asset discovery:
 * Any .mp3 / audio files placed in src/assets/music/<Category>/<file>.mp3
 * are automatically bundled into the app for all users offline.
 */
const BUNDLED_AUDIO_MODULES = import.meta.glob<string>(
  '../assets/music/**/*.{mp3,mp4,wav,m4a,aac,ogg,flac}',
  { eager: true, query: '?url', import: 'default' }
);

const BUNDLED_COVER_MODULES = import.meta.glob<string>(
  '../assets/music/**/*.{jpg,jpeg,png,webp}',
  { eager: true, query: '?url', import: 'default' }
);

function normalizePathKey(rawPath: string): string {
  return rawPath.replace(/\.[^/.]+$/, '').toLowerCase();
}

function parseBundledPathInfo(filePath: string): {
  id: string;
  category: string;
  title: string;
  artist: string;
  baseKey: string;
} {
  const marker = '/assets/music/';
  const idx = filePath.indexOf(marker);
  const relative = idx >= 0 ? filePath.slice(idx + marker.length) : filePath;
  const parts = relative.split('/').filter(Boolean);

  const fileName = parts[parts.length - 1] || 'Track.mp3';
  const category = parts.length >= 2 ? parts[0].replace(/[-_]/g, ' ').trim() : 'General';
  const baseName = fileName.replace(/\.[^/.]+$/, '').replace(/_/g, ' ').trim();
  const split = baseName.split(/\s+[-–]\s+/);

  const artist = split.length >= 2 ? split[0].trim() : 'My Music';
  const title = split.length >= 2 ? split.slice(1).join(' - ').trim() : baseName || 'Untitled Track';

  const safeId = `bundled_${relative.replace(/[^a-zA-Z0-9_-]/g, '_').toLowerCase()}`;

  return {
    id: safeId,
    category: category || 'General',
    title,
    artist,
    baseKey: normalizePathKey(filePath),
  };
}

function readAudioDuration(url: string): Promise<number> {
  return new Promise((resolve) => {
    const audio = document.createElement('audio');
    let settled = false;

    const finish = (dur: number) => {
      if (settled) return;
      settled = true;
      audio.removeAttribute('src');
      audio.load();
      resolve(Number.isFinite(dur) && dur > 0 ? dur : 0);
    };

    const timer = window.setTimeout(() => finish(0), 3000);
    audio.preload = 'metadata';
    audio.onloadedmetadata = () => {
      window.clearTimeout(timer);
      finish(audio.duration);
    };
    audio.onerror = () => {
      window.clearTimeout(timer);
      finish(0);
    };
    audio.src = url;
  });
}

async function readId3FromBundledUrl(url: string): Promise<{
  title?: string;
  artist?: string;
  album?: string;
  artworkDataUrl?: string;
}> {
  if (!url.toLowerCase().split('?')[0].endsWith('.mp3')) {
    return {};
  }
  try {
    const cached = await getCachedAudioResponse(url);
    if (cached) {
      const blob = await cached.blob();
      const headSlice = blob.slice(0, Math.min(blob.size, 1536 * 1024));
      const buf = await headSlice.arrayBuffer();
      return parseID3v2(buf);
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      return {};
    }

    const resp = await fetch(url, {
      headers: { Range: 'bytes=0-1572863' },
    });
    if (!resp.ok) return {};
    const buf = await resp.arrayBuffer();
    return parseID3v2(buf.slice(0, Math.min(buf.byteLength, 1536 * 1024)));
  } catch {
    return {};
  }
}

function readStoredManifestFallback(): BundledLibraryManifest {
  try {
    const raw = localStorage.getItem(OFFLINE_MANIFEST_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as BundledLibraryManifest;
      if (Array.isArray(parsed?.tracks) && parsed.tracks.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Ignore
  }
  return bundledLibraryManifest as BundledLibraryManifest;
}

function appendManifestTracks(
  manifest: BundledLibraryManifest,
  merged: BundledTrack[],
  seenUrls: Set<string>,
  seenIds: Set<string>,
  manifestIds: Set<string>
) {
  if (!Array.isArray(manifest.tracks)) return;
  for (const item of manifest.tracks) {
    if (!item || !item.audioFile || !item.title) continue;
    const normalizedAudioUrl = item.audioFile.startsWith('/')
      ? item.audioFile
      : `/music/${item.audioFile.replace(/^\.?\//, '')}`;
    const candidateId = item.id || `manifest_${merged.length + 1}`;
    if (seenUrls.has(normalizedAudioUrl) || seenIds.has(candidateId)) continue;
    seenUrls.add(normalizedAudioUrl);
    seenIds.add(candidateId);
    manifestIds.add(candidateId);

    const normalizedCover = item.coverImage
      ? item.coverImage.startsWith('/') || item.coverImage.startsWith('data:')
        ? item.coverImage
        : `/music/${item.coverImage.replace(/^\.?\//, '')}`
      : undefined;

    merged.push({
      id: candidateId,
      title: item.title.trim(),
      artist: (item.artist || 'My Music').trim(),
      album: (item.album || 'My Music Offline').trim(),
      category: (item.category || 'General').trim(),
      audioUrl: normalizedAudioUrl,
      coverUrl: normalizedCover,
      duration: typeof item.duration === 'number' && item.duration > 0 ? item.duration : 0,
    });
  }
}

function buildSrcAssetTracks(): BundledTrack[] {
  const coverMap = new Map<string, string>();
  Object.entries(BUNDLED_COVER_MODULES).forEach(([path, url]) => {
    coverMap.set(normalizePathKey(path), url);
  });

  return Object.entries(BUNDLED_AUDIO_MODULES)
    .map(([filePath, audioUrl]) => {
      const parsed = parseBundledPathInfo(filePath);
      const matchedCover = coverMap.get(parsed.baseKey);
      return {
        id: parsed.id,
        title: parsed.title,
        artist: parsed.artist,
        album: 'My Music Offline',
        category: parsed.category,
        audioUrl,
        coverUrl: matchedCover,
        duration: 0,
      };
    })
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function getInitialBundledTracks(): BundledTrack[] {
  const fromSrcAssets = buildSrcAssetTracks();
  const seenUrls = new Set(fromSrcAssets.map((t) => t.audioUrl));
  const seenIds = new Set(fromSrcAssets.map((t) => t.id));
  const manifestIds = new Set<string>();
  const merged: BundledTrack[] = [...fromSrcAssets];

  appendManifestTracks(
    bundledLibraryManifest as BundledLibraryManifest,
    merged,
    seenUrls,
    seenIds,
    manifestIds
  );
  return merged;
}

export async function loadManifestTracksImmediate(): Promise<{
  tracks: BundledTrack[];
  manifestIds: Set<string>;
}> {
  const fromSrcAssets = buildSrcAssetTracks();
  const seenUrls = new Set(fromSrcAssets.map((t) => t.audioUrl));
  const seenIds = new Set(fromSrcAssets.map((t) => t.id));
  const manifestIds = new Set<string>();
  const merged: BundledTrack[] = [...fromSrcAssets];

  let activeManifest: BundledLibraryManifest | null = null;

  try {
    const res = await fetch('/music/library.json', { cache: 'default' });
    if (res.ok) {
      const manifest = (await res.json()) as BundledLibraryManifest;
      if (Array.isArray(manifest.tracks)) {
        activeManifest = manifest;
        try {
          localStorage.setItem(OFFLINE_MANIFEST_STORAGE_KEY, JSON.stringify(manifest));
        } catch {
          // Ignore
        }
      }
    }
  } catch {
    // Fallback
  }

  if (!activeManifest) {
    activeManifest = readStoredManifestFallback();
  }

  appendManifestTracks(activeManifest, merged, seenUrls, seenIds, manifestIds);
  return { tracks: merged, manifestIds };
}

export async function hydrateBundledTracksMetadata(
  baseTracks: BundledTrack[],
  manifestIds: Set<string>,
  onTrackHydrated?: (hydratedTrack: BundledTrack, index: number) => void
): Promise<BundledTrack[]> {
  const results = [...baseTracks];

  // Process hydration 1 track at a time with short idle yields so UI never hangs
  for (let i = 0; i < baseTracks.length; i++) {
    const track = baseTracks[i];
    const isManifestTrack = manifestIds.has(track.id);
    const hasAllMetadata = Boolean(track.coverUrl) && track.duration > 0 && isManifestTrack;
    if (!hasAllMetadata) {
      const [id3, measuredDuration] = await Promise.all([
        readId3FromBundledUrl(track.audioUrl),
        track.duration > 0 ? Promise.resolve(track.duration) : readAudioDuration(track.audioUrl),
      ]);
      const updated: BundledTrack = {
        ...track,
        title: isManifestTrack ? track.title : id3.title || track.title,
        artist: isManifestTrack ? track.artist : id3.artist || track.artist,
        album: isManifestTrack ? track.album : id3.album || track.album,
        coverUrl: track.coverUrl || id3.artworkDataUrl,
        duration: measuredDuration || track.duration || 0,
      };
      results[i] = updated;
      if (onTrackHydrated) {
        onTrackHydrated(updated, i);
      }
      await new Promise((r) => setTimeout(r, 40));
    }
  }

  return results;
}

export async function loadCompleteBundledLibrary(
  onTrackHydrated?: (hydratedTrack: BundledTrack, index: number) => void
): Promise<BundledTrack[]> {
  const { tracks, manifestIds } = await loadManifestTracksImmediate();
  return hydrateBundledTracksMetadata(tracks, manifestIds, onTrackHydrated);
}
