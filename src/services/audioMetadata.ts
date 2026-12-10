export interface ExtractedAudioMetadata {
  title: string;
  artist: string;
  album: string;
  duration: number;
  artworkDataUrl?: string;
}

const SUPPORTED_EXTENSIONS = new Set(['mp3', 'wav', 'm4a', 'aac', 'ogg', 'oga', 'webm', 'flac']);

export function isSupportedAudioFile(file: File): boolean {
  const ext = file.name.split('.').pop()?.toLowerCase() || '';
  if (file.type.startsWith('audio/')) return true;
  return SUPPORTED_EXTENSIONS.has(ext);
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
    artist: 'Local Audio',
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
  // Skip extended header if present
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
      // Parse APIC frame: [encoding][mime\0][picType][desc\0][imageBytes]
      const encoding = frameData[0];
      let p = 1;
      let mime = '';
      while (p < frameData.length && frameData[p] !== 0) {
        mime += String.fromCharCode(frameData[p]);
        p++;
      }
      p += 1; // null terminator
      p += 1; // picture type byte
      // Skip description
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

function getAudioDuration(file: File): Promise<number> {
  return new Promise((resolve) => {
    const audio = document.createElement('audio');
    const objectUrl = URL.createObjectURL(file);
    let settled = false;

    const finish = (dur: number) => {
      if (settled) return;
      settled = true;
      URL.revokeObjectURL(objectUrl);
      audio.src = '';
      resolve(Number.isFinite(dur) && dur > 0 ? dur : 0);
    };

    const timer = window.setTimeout(() => finish(0), 4000);

    audio.preload = 'metadata';
    audio.onloadedmetadata = () => {
      window.clearTimeout(timer);
      finish(audio.duration);
    };
    audio.onerror = () => {
      window.clearTimeout(timer);
      finish(0);
    };
    audio.src = objectUrl;
  });
}

export async function extractAudioMetadata(file: File): Promise<ExtractedAudioMetadata> {
  const fallback = cleanFileName(file.name);
  let id3: Partial<ExtractedAudioMetadata> = {};

  try {
    // Read first 1.5MB max for ID3v2 + embedded artwork
    const headSlice = file.slice(0, Math.min(file.size, 1536 * 1024));
    const buffer = await headSlice.arrayBuffer();
    id3 = parseID3v2(buffer);
  } catch {
    // Gracefully ignore tag parsing failure
  }

  const duration = await getAudioDuration(file);

  return {
    title: id3.title || fallback.title,
    artist: id3.artist || fallback.artist,
    album: id3.album || 'Offline Library',
    duration,
    artworkDataUrl: id3.artworkDataUrl,
  };
}
