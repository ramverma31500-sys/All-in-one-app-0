export interface ExtractedAudioMetadata {
  title: string;
  artist: string;
  album: string;
  duration: number;
  artworkDataUrl?: string;
}

export interface PreparedAudioImport {
  supported: boolean;
  mimeType: string;
  blob: Blob;
  metadata: ExtractedAudioMetadata;
}

const EXTENSION_TO_MIME: Record<string, string> = {
  mp3: 'audio/mpeg',
  wav: 'audio/wav',
  m4a: 'audio/mp4',
  mp4: 'audio/mp4',
  aac: 'audio/aac',
  ogg: 'audio/ogg',
  oga: 'audio/ogg',
  opus: 'audio/opus',
  webm: 'audio/webm',
  flac: 'audio/flac',
  '3gp': 'audio/3gpp',
  '3gpp': 'audio/3gpp',
  amr: 'audio/amr',
  wma: 'audio/x-ms-wma',
  mka: 'audio/x-matroska',
  mkv: 'video/x-matroska',
  mid: 'audio/midi',
  midi: 'audio/midi',
  caf: 'audio/x-caf',
  aiff: 'audio/aiff',
  aif: 'audio/aiff',
  mov: 'video/quicktime',
};

const SUPPORTED_EXTENSIONS = new Set(Object.keys(EXTENSION_TO_MIME));

const NON_MEDIA_EXTENSIONS = new Set([
  'jpg',
  'jpeg',
  'png',
  'gif',
  'webp',
  'bmp',
  'svg',
  'heic',
  'pdf',
  'txt',
  'md',
  'json',
  'xml',
  'html',
  'css',
  'js',
  'ts',
  'zip',
  'rar',
  '7z',
  'apk',
  'exe',
  'doc',
  'docx',
  'xls',
  'xlsx',
  'ppt',
  'pptx',
  'csv',
]);

const SUPPORTED_VIDEO_MIMES = new Set([
  'video/mp4',
  'video/webm',
  'video/3gpp',
  'video/ogg',
  'video/quicktime',
  'video/x-matroska',
  'application/ogg',
]);

export function sniffAudioMimeFromBytes(bytes: Uint8Array): string | null {
  if (bytes.length < 4) return null;

  // ID3v2 ("ID3") -> MP3
  if (bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33) {
    return 'audio/mpeg';
  }
  // RIFF....WAVE -> WAV
  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x41 &&
    bytes[10] === 0x56 &&
    bytes[11] === 0x45
  ) {
    return 'audio/wav';
  }
  // OggS -> OGG / Opus
  if (bytes[0] === 0x4f && bytes[1] === 0x67 && bytes[2] === 0x67 && bytes[3] === 0x53) {
    return 'audio/ogg';
  }
  // fLaC -> FLAC
  if (bytes[0] === 0x66 && bytes[1] === 0x4c && bytes[2] === 0x61 && bytes[3] === 0x43) {
    return 'audio/flac';
  }
  // MP4 / M4A / 3GP ("ftyp" at offset 4)
  if (
    bytes.length >= 8 &&
    bytes[4] === 0x66 &&
    bytes[5] === 0x74 &&
    bytes[6] === 0x79 &&
    bytes[7] === 0x70
  ) {
    return 'audio/mp4';
  }
  // EBML (WebM / MKA / MKV)
  if (bytes[0] === 0x1a && bytes[1] === 0x45 && bytes[2] === 0xdf && bytes[3] === 0xa3) {
    return 'audio/webm';
  }
  // #!AMR
  if (
    bytes.length >= 5 &&
    bytes[0] === 0x23 &&
    bytes[1] === 0x21 &&
    bytes[2] === 0x41 &&
    bytes[3] === 0x4d &&
    bytes[4] === 0x52
  ) {
    return 'audio/amr';
  }
  // MThd -> MIDI
  if (bytes[0] === 0x4d && bytes[1] === 0x54 && bytes[2] === 0x68 && bytes[3] === 0x64) {
    return 'audio/midi';
  }
  // ADTS AAC or raw MP3 frame sync (0xFF 0xE0 mask)
  if (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0) {
    return (bytes[1] & 0x06) === 0x00 ? 'audio/aac' : 'audio/mpeg';
  }

  return null;
}

export async function resolveStoredAudioBlob(
  blob: Blob,
  fileName = '',
  fallbackMime = ''
): Promise<Blob> {
  if (
    blob.type &&
    blob.type !== 'application/octet-stream' &&
    (blob.type.startsWith('audio/') || SUPPORTED_VIDEO_MIMES.has(blob.type))
  ) {
    return blob;
  }

  try {
    const head = new Uint8Array(await blob.slice(0, 64).arrayBuffer());
    const sniffed = sniffAudioMimeFromBytes(head);
    if (sniffed) {
      return new Blob([blob], { type: sniffed });
    }
  } catch {
    // Ignore slice read failures
  }

  const ext = fileName.includes('.') ? fileName.split('.').pop()?.toLowerCase() || '' : '';
  const fromExt = ext ? EXTENSION_TO_MIME[ext] : undefined;
  const resolved =
    fromExt ||
    (fallbackMime && fallbackMime !== 'application/octet-stream' ? fallbackMime : 'audio/mp4');
  return new Blob([blob], { type: resolved });
}

export function isSupportedAudioFile(file: File): boolean {
  const ext = file.name.includes('.') ? file.name.split('.').pop()?.toLowerCase() || '' : '';
  if (NON_MEDIA_EXTENSIONS.has(ext)) return false;
  if (file.type.startsWith('audio/')) return true;
  if (SUPPORTED_VIDEO_MIMES.has(file.type.toLowerCase())) return true;
  if (SUPPORTED_EXTENSIONS.has(ext)) return true;
  // Allow extensionless or generic Android content:// files to proceed to byte-sniffing & playable probe
  if (!ext || file.type === '' || file.type === 'application/octet-stream') {
    return file.size > 0;
  }
  return false;
}

function cleanFileName(fileName: string): { title: string; artist: string } {
  const base = fileName.replace(/\.[^/.]+$/, '').replace(/_/g, ' ').trim();
  const dashSplit = base.split(/\s+[-–]\s+/);
  if (dashSplit.length >= 2) {
    return {
      artist: dashSplit[0].trim() || 'Unknown Artist',
      title: dashSplit.slice(1).join(' - ').trim() || base,
    };
  }
  return {
    title: base || 'Untitled Track',
    artist: 'Offline Music',
  };
}

function decodeTextFrame(bytes: Uint8Array): string {
  if (bytes.length === 0) return '';
  const encoding = bytes[0];
  const payload = bytes.slice(1);
  try {
    if (encoding === 0) {
      return new TextDecoder('iso-8859-1').decode(payload).replace(/\0/g, '').trim();
    }
    if (encoding === 1) {
      return new TextDecoder('utf-16').decode(payload).replace(/\0/g, '').trim();
    }
    if (encoding === 2) {
      return new TextDecoder('utf-16be').decode(payload).replace(/\0/g, '').trim();
    }
    return new TextDecoder('utf-8').decode(payload).replace(/\0/g, '').trim();
  } catch {
    return new TextDecoder('utf-8', { fatal: false }).decode(payload).replace(/\0/g, '').trim();
  }
}

function arrayBufferToBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

export function parseID3v2(buffer: ArrayBuffer): Partial<ExtractedAudioMetadata> {
  const view = new DataView(buffer);
  const bytes = new Uint8Array(buffer);
  if (bytes.length < 10) return {};
  if (bytes[0] !== 0x49 || bytes[1] !== 0x44 || bytes[2] !== 0x33) return {}; // "ID3"

  const version = bytes[3];
  const flags = bytes[5];
  const tagSize =
    ((bytes[6] & 0x7f) << 21) |
    ((bytes[7] & 0x7f) << 14) |
    ((bytes[8] & 0x7f) << 7) |
    (bytes[9] & 0x7f);

  let offset = 10;
  if ((flags & 0x40) !== 0 && offset + 4 <= bytes.length) {
    const extSize = view.getUint32(offset, false);
    offset += version === 4 ? extSize : extSize + 4;
  }

  const end = Math.min(bytes.length, 10 + tagSize);
  const result: Partial<ExtractedAudioMetadata> = {};

  while (offset + 10 <= end) {
    const frameId = String.fromCharCode(
      bytes[offset],
      bytes[offset + 1],
      bytes[offset + 2],
      bytes[offset + 3]
    );
    if (!/^[A-Z0-9]{4}$/.test(frameId)) break;

    let frameSize = 0;
    if (version === 4) {
      frameSize =
        ((bytes[offset + 4] & 0x7f) << 21) |
        ((bytes[offset + 5] & 0x7f) << 14) |
        ((bytes[offset + 6] & 0x7f) << 7) |
        (bytes[offset + 7] & 0x7f);
    } else {
      frameSize = view.getUint32(offset + 4, false);
    }

    offset += 10;
    if (frameSize <= 0 || offset + frameSize > end) break;

    const frameData = bytes.slice(offset, offset + frameSize);
    if (frameId === 'TIT2') {
      const t = decodeTextFrame(frameData);
      if (t) result.title = t;
    } else if (frameId === 'TPE1') {
      const a = decodeTextFrame(frameData);
      if (a) result.artist = a;
    } else if (frameId === 'TALB') {
      const al = decodeTextFrame(frameData);
      if (al) result.album = al;
    } else if (frameId === 'APIC' && !result.artworkDataUrl) {
      const encoding = frameData[0];
      let p = 1;
      let mime = '';
      while (p < frameData.length && frameData[p] !== 0) {
        mime += String.fromCharCode(frameData[p]);
        p++;
      }
      p += 1;
      p += 1;
      if (encoding === 1 || encoding === 2) {
        while (p + 1 < frameData.length && !(frameData[p] === 0 && frameData[p + 1] === 0)) {
          p += 2;
        }
        p += 2;
      } else {
        while (p < frameData.length && frameData[p] !== 0) {
          p++;
        }
        p += 1;
      }
      if (p < frameData.length) {
        const imgBytes = frameData.slice(p);
        if (imgBytes.length > 32 && imgBytes.length < 4 * 1024 * 1024) {
          const validMime = mime && mime.includes('/') ? mime : 'image/jpeg';
          result.artworkDataUrl = `data:${validMime};base64,${arrayBufferToBase64(imgBytes)}`;
        }
      }
    }

    offset += frameSize;
  }

  return result;
}

function probeMediaElement(
  blob: Blob,
  tagName: 'audio' | 'video'
): Promise<{ playable: boolean; duration: number }> {
  return new Promise((resolve) => {
    const el = document.createElement(tagName);
    const objectUrl = URL.createObjectURL(blob);
    let settled = false;

    const finish = (playable: boolean, dur: number) => {
      if (settled) return;
      settled = true;
      URL.revokeObjectURL(objectUrl);
      el.removeAttribute('src');
      el.load();
      resolve({
        playable,
        duration: Number.isFinite(dur) && dur > 0 ? dur : 0,
      });
    };

    const timer = window.setTimeout(() => finish(false, 0), 3500);

    el.preload = 'metadata';
    el.muted = true;
    el.onloadedmetadata = () => {
      window.clearTimeout(timer);
      finish(true, el.duration);
    };
    el.oncanplay = () => {
      window.clearTimeout(timer);
      finish(true, el.duration);
    };
    el.onerror = () => {
      window.clearTimeout(timer);
      finish(false, 0);
    };
    el.src = objectUrl;
  });
}

async function getMediaProbeResult(blob: Blob): Promise<{ playable: boolean; duration: number }> {
  const audioProbe = await probeMediaElement(blob, 'audio');
  if (audioProbe.playable) return audioProbe;
  return probeMediaElement(blob, 'video');
}

export async function prepareAudioFileForImport(file: File): Promise<PreparedAudioImport> {
  const ext = file.name.includes('.') ? file.name.split('.').pop()?.toLowerCase() || '' : '';
  if (file.size <= 0 || NON_MEDIA_EXTENSIONS.has(ext)) {
    return {
      supported: false,
      mimeType: file.type || 'application/octet-stream',
      blob: file,
      metadata: { title: file.name, artist: 'Offline Music', album: 'Offline Library', duration: 0 },
    };
  }

  let headBuffer: ArrayBuffer | null = null;
  let id3: Partial<ExtractedAudioMetadata> = {};
  let sniffedMime: string | null = null;

  try {
    const headSlice = file.slice(0, Math.min(file.size, 1536 * 1024));
    headBuffer = await headSlice.arrayBuffer();
    sniffedMime = sniffAudioMimeFromBytes(new Uint8Array(headBuffer, 0, Math.min(headBuffer.byteLength, 64)));
    id3 = parseID3v2(headBuffer);
  } catch {
    // Gracefully ignore tag/header read failures
  }

  const extMime = ext ? EXTENSION_TO_MIME[ext] : undefined;
  const declaredMime =
    file.type && file.type !== 'application/octet-stream' ? file.type.toLowerCase() : '';
  const hasKnownType =
    Boolean(sniffedMime) ||
    Boolean(extMime) ||
    declaredMime.startsWith('audio/') ||
    SUPPORTED_VIDEO_MIMES.has(declaredMime);

  let resolvedMime =
    sniffedMime ||
    (declaredMime.startsWith('audio/') || SUPPORTED_VIDEO_MIMES.has(declaredMime)
      ? declaredMime
      : extMime) ||
    'audio/mp4';

  // Materialize a clean in-memory Blob so Android content:// URI expiry never breaks IndexedDB storage/playback
  let standaloneBlob: Blob = file;
  try {
    const fullBuffer = await file.arrayBuffer();
    standaloneBlob = new Blob([fullBuffer], { type: resolvedMime });
  } catch {
    standaloneBlob =
      file.type === resolvedMime ? file : new Blob([file], { type: resolvedMime });
  }

  const probe = await getMediaProbeResult(standaloneBlob);
  if (!hasKnownType && !probe.playable) {
    return {
      supported: false,
      mimeType: resolvedMime,
      blob: standaloneBlob,
      metadata: {
        title: file.name,
        artist: 'Offline Music',
        album: 'Offline Library',
        duration: 0,
      },
    };
  }

  if (resolvedMime === 'video/mp4') resolvedMime = 'audio/mp4';
  if (resolvedMime === 'video/webm') resolvedMime = 'audio/webm';

  const fallback = cleanFileName(file.name);
  return {
    supported: true,
    mimeType: resolvedMime,
    blob:
      standaloneBlob.type === resolvedMime
        ? standaloneBlob
        : new Blob([standaloneBlob], { type: resolvedMime }),
    metadata: {
      title: id3.title || fallback.title,
      artist: id3.artist || fallback.artist,
      album: id3.album || 'Offline Library',
      duration: probe.duration,
      artworkDataUrl: id3.artworkDataUrl,
    },
  };
}

export async function extractAudioMetadata(file: File): Promise<ExtractedAudioMetadata> {
  const prepared = await prepareAudioFileForImport(file);
  return prepared.metadata;
}
