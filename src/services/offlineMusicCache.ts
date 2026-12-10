export const OFFLINE_AUDIO_CACHE_NAME = 'aio-my-music-audio-v1';
export const OFFLINE_MANIFEST_STORAGE_KEY = 'aio_my_music_manifest_v1';

const MIME_BY_EXT: Record<string, string> = {
  mp3: 'audio/mpeg',
  mp4: 'audio/mp4',
  m4a: 'audio/mp4',
  aac: 'audio/aac',
  wav: 'audio/wav',
  ogg: 'audio/ogg',
  flac: 'audio/flac',
};

export function inferAudioMimeType(url: string): string {
  const clean = url.split('?')[0].split('#')[0].toLowerCase();
  const ext = clean.split('.').pop() || '';
  return MIME_BY_EXT[ext] || 'audio/mpeg';
}

function hasCacheStorage(): boolean {
  return typeof window !== 'undefined' && 'caches' in window;
}

export async function getCachedAudioResponse(audioUrl: string): Promise<Response | null> {
  if (!hasCacheStorage()) return null;
  try {
    const dedicated = await caches.open(OFFLINE_AUDIO_CACHE_NAME);
    const hit = await dedicated.match(audioUrl, { ignoreSearch: true });
    if (hit && hit.ok) return hit;

    // Also check Workbox precache or runtime caches if already cached by the PWA Service Worker
    const anyHit = await caches.match(audioUrl, { ignoreSearch: true });
    if (anyHit && anyHit.ok) return anyHit;

    return null;
  } catch {
    return null;
  }
}

export async function isAudioCachedOffline(audioUrl: string): Promise<boolean> {
  const hit = await getCachedAudioResponse(audioUrl);
  return hit !== null;
}

export async function cacheAudioFileOffline(audioUrl: string): Promise<boolean> {
  if (!hasCacheStorage()) return false;
  try {
    const dedicated = await caches.open(OFFLINE_AUDIO_CACHE_NAME);
    const existing = await dedicated.match(audioUrl, { ignoreSearch: true });
    if (existing && existing.ok) return true;

    // If Workbox SW already has it in another cache, copy it into our dedicated offline cache
    const swCached = await caches.match(audioUrl, { ignoreSearch: true });
    if (swCached && swCached.ok) {
      await dedicated.put(audioUrl, swCached.clone());
      return true;
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      return false;
    }

    const response = await fetch(audioUrl, { cache: 'default' });
    // Cache.put throws TypeError on 206 Partial Content; only cache complete 200 responses
    if (!response.ok || response.status !== 200) return false;

    await dedicated.put(audioUrl, response.clone());
    return true;
  } catch {
    return false;
  }
}

export async function getCachedAudioBlobUrl(audioUrl: string): Promise<string | null> {
  try {
    const cached = await getCachedAudioResponse(audioUrl);
    if (!cached) return null;
    const rawBlob = await cached.blob();
    if (rawBlob.size === 0) return null;
    const mime =
      rawBlob.type && rawBlob.type !== 'application/octet-stream'
        ? rawBlob.type
        : inferAudioMimeType(audioUrl);
    const normalizedBlob =
      rawBlob.type === mime ? rawBlob : new Blob([rawBlob], { type: mime });
    return URL.createObjectURL(normalizedBlob);
  } catch {
    return null;
  }
}

export interface ResolvedAudioSource {
  src: string;
  isObjectUrl: boolean;
  fromCache: boolean;
}

export async function resolvePlayableAudioSource(
  audioUrl: string
): Promise<ResolvedAudioSource> {
  const blobUrl = await getCachedAudioBlobUrl(audioUrl);
  if (blobUrl) {
    return {
      src: blobUrl,
      isObjectUrl: true,
      fromCache: true,
    };
  }

  // Opportunistically cache in background when playing online
  if (typeof navigator === 'undefined' || navigator.onLine !== false) {
    void cacheAudioFileOffline(audioUrl);
  }

  return {
    src: audioUrl,
    isObjectUrl: false,
    fromCache: false,
  };
}
