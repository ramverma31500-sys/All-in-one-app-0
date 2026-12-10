import { WrappedKeyBundle } from '../types/vault';

const PBKDF2_ITERATIONS = 310_000;
const RECOVERY_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function ensureWebCrypto(): SubtleCrypto {
  if (typeof window === 'undefined' || !window.crypto?.subtle) {
    throw new Error('Web Crypto API is unavailable in this environment.');
  }
  return window.crypto.subtle;
}

function toArrayBuffer(view: Uint8Array): ArrayBuffer {
  const copy = new Uint8Array(view.byteLength);
  copy.set(view);
  return copy.buffer;
}

export function randomBytes(length: number): Uint8Array {
  const bytes = new Uint8Array(length);
  window.crypto.getRandomValues(bytes);
  return bytes;
}

export async function sha256Hex(buffer: ArrayBuffer): Promise<string> {
  const subtle = ensureWebCrypto();
  const digest = await subtle.digest('SHA-256', buffer);
  const view = new Uint8Array(digest);
  let hex = '';
  for (let i = 0; i < view.length; i += 1) {
    hex += view[i].toString(16).padStart(2, '0');
  }
  return hex;
}

export async function generateMasterKey(): Promise<CryptoKey> {
  const subtle = ensureWebCrypto();
  return subtle.generateKey(
    { name: 'AES-GCM', length: 256 },
    true, // extractable only transiently when wrapping under a newly derived KEK
    ['encrypt', 'decrypt']
  );
}

export async function generateNonExtractableStorageKey(): Promise<CryptoKey> {
  const subtle = ensureWebCrypto();
  return subtle.generateKey(
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

async function deriveKekFromSecret(secret: string, salt: Uint8Array): Promise<CryptoKey> {
  const subtle = ensureWebCrypto();
  const encoder = new TextEncoder();
  const rawSecret = encoder.encode(secret);
  try {
    const baseKey = await subtle.importKey(
      'raw',
      toArrayBuffer(rawSecret),
      'PBKDF2',
      false,
      ['deriveKey']
    );
    return await subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: toArrayBuffer(salt),
        iterations: PBKDF2_ITERATIONS,
        hash: 'SHA-256',
      },
      baseKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  } finally {
    rawSecret.fill(0);
  }
}

export async function wrapMasterKeyWithSecret(
  masterKey: CryptoKey,
  secret: string
): Promise<WrappedKeyBundle> {
  const subtle = ensureWebCrypto();
  const salt = randomBytes(16);
  const iv = randomBytes(12);
  const kek = await deriveKekFromSecret(secret, salt);
  const rawMaster = await subtle.exportKey('raw', masterKey);
  const rawView = new Uint8Array(rawMaster);
  try {
    const wrappedKey = await subtle.encrypt(
      { name: 'AES-GCM', iv: toArrayBuffer(iv) },
      kek,
      rawMaster
    );
    return { salt, wrappedKey, iv };
  } finally {
    rawView.fill(0);
  }
}

export async function unwrapMasterKeyWithSecret(
  secret: string,
  salt: Uint8Array,
  wrappedKey: ArrayBuffer,
  iv: Uint8Array
): Promise<CryptoKey> {
  const subtle = ensureWebCrypto();
  const kek = await deriveKekFromSecret(secret, salt);
  const rawMaster = await subtle.decrypt(
    { name: 'AES-GCM', iv: toArrayBuffer(iv) },
    kek,
    wrappedKey
  );
  const rawView = new Uint8Array(rawMaster);
  try {
    return await subtle.importKey(
      'raw',
      rawMaster,
      { name: 'AES-GCM', length: 256 },
      true,
      ['encrypt', 'decrypt']
    );
  } finally {
    rawView.fill(0);
  }
}

export async function wrapMasterKeyWithCryptoKey(
  masterKey: CryptoKey,
  storageKey: CryptoKey
): Promise<{ wrappedKey: ArrayBuffer; iv: Uint8Array }> {
  const subtle = ensureWebCrypto();
  const iv = randomBytes(12);
  const rawMaster = await subtle.exportKey('raw', masterKey);
  const rawView = new Uint8Array(rawMaster);
  try {
    const wrappedKey = await subtle.encrypt(
      { name: 'AES-GCM', iv: toArrayBuffer(iv) },
      storageKey,
      rawMaster
    );
    return { wrappedKey, iv };
  } finally {
    rawView.fill(0);
  }
}

export async function unwrapMasterKeyWithCryptoKey(
  storageKey: CryptoKey,
  wrappedKey: ArrayBuffer,
  iv: Uint8Array
): Promise<CryptoKey> {
  const subtle = ensureWebCrypto();
  const rawMaster = await subtle.decrypt(
    { name: 'AES-GCM', iv: toArrayBuffer(iv) },
    storageKey,
    wrappedKey
  );
  const rawView = new Uint8Array(rawMaster);
  try {
    return await subtle.importKey(
      'raw',
      rawMaster,
      { name: 'AES-GCM', length: 256 },
      true,
      ['encrypt', 'decrypt']
    );
  } finally {
    rawView.fill(0);
  }
}

export async function encryptBuffer(
  masterKey: CryptoKey,
  plainBuffer: ArrayBuffer
): Promise<{ iv: Uint8Array; encryptedData: ArrayBuffer }> {
  const subtle = ensureWebCrypto();
  const iv = randomBytes(12);
  const encryptedData = await subtle.encrypt(
    { name: 'AES-GCM', iv: toArrayBuffer(iv) },
    masterKey,
    plainBuffer
  );
  return { iv, encryptedData };
}

export async function decryptBuffer(
  masterKey: CryptoKey,
  encryptedData: ArrayBuffer,
  iv: Uint8Array
): Promise<ArrayBuffer> {
  const subtle = ensureWebCrypto();
  return subtle.decrypt(
    { name: 'AES-GCM', iv: toArrayBuffer(iv) },
    masterKey,
    encryptedData
  );
}

export function generateRecoveryKey(): string {
  const bytes = randomBytes(24);
  const chars: string[] = [];
  for (let i = 0; i < bytes.length; i += 1) {
    chars.push(RECOVERY_ALPHABET[bytes[i] % RECOVERY_ALPHABET.length]);
  }
  const groups: string[] = [];
  for (let i = 0; i < chars.length; i += 4) {
    groups.push(chars.slice(i, i + 4).join(''));
  }
  return groups.join('-');
}

export function normalizeRecoveryKey(input: string): string {
  return input.toUpperCase().replace(/[^A-Z0-9]/g, '');
}

export function formatRecoveryKeyForWrapping(input: string): string {
  const clean = normalizeRecoveryKey(input);
  const groups: string[] = [];
  for (let i = 0; i < clean.length; i += 4) {
    groups.push(clean.slice(i, i + 4));
  }
  return groups.join('-');
}

// ---- WebAuthn Platform Biometric Verification ----

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlToBytes(str: string): Uint8Array {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export async function isPlatformBiometricAvailable(): Promise<boolean> {
  try {
    if (
      typeof window === 'undefined' ||
      !window.isSecureContext ||
      !window.PublicKeyCredential ||
      typeof window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable !== 'function'
    ) {
      return false;
    }
    return await window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
  } catch {
    return false;
  }
}

export async function registerPlatformBiometric(userLabel: string): Promise<string> {
  if (!(await isPlatformBiometricAvailable())) {
    throw new Error('Platform biometric authenticator is unavailable on this device/browser.');
  }

  const challenge = randomBytes(32);
  const userId = randomBytes(16);

  const credential = (await navigator.credentials.create({
    publicKey: {
      challenge: toArrayBuffer(challenge),
      rp: {
        name: 'ALL IN ONE APP — Private Vault',
        id: window.location.hostname,
      },
      user: {
        id: toArrayBuffer(userId),
        name: userLabel || 'Vault Owner',
        displayName: userLabel || 'Vault Owner',
      },
      pubKeyCredParams: [
        { type: 'public-key', alg: -7 },
        { type: 'public-key', alg: -257 },
      ],
      authenticatorSelection: {
        authenticatorAttachment: 'platform',
        userVerification: 'required',
        residentKey: 'preferred',
      },
      timeout: 60_000,
      attestation: 'none',
    },
  })) as PublicKeyCredential | null;

  if (!credential) {
    throw new Error('Biometric setup was cancelled.');
  }

  return bytesToBase64Url(new Uint8Array(credential.rawId));
}

export async function verifyPlatformBiometric(credentialId: string): Promise<boolean> {
  if (!(await isPlatformBiometricAvailable())) {
    throw new Error('Platform biometric authenticator is unavailable.');
  }

  const challenge = randomBytes(32);
  const rawId = base64UrlToBytes(credentialId);

  const assertion = await navigator.credentials.get({
    publicKey: {
      challenge: toArrayBuffer(challenge),
      rpId: window.location.hostname,
      allowCredentials: [
        {
          id: toArrayBuffer(rawId),
          type: 'public-key',
          transports: ['internal'],
        },
      ],
      userVerification: 'required',
      timeout: 60_000,
    },
  });

  return Boolean(assertion);
}

// ---- Private Media Thumbnail Helper (encrypted before storage) ----

export async function generateMediaThumbnail(file: File): Promise<{
  thumbBuffer?: ArrayBuffer;
  width?: number;
  height?: number;
  duration?: number;
}> {
  if (file.type.startsWith('image/')) {
    return new Promise((resolve) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        try {
          const maxDim = 420;
          const ratio = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
          const targetW = Math.max(1, Math.round(img.naturalWidth * ratio));
          const targetH = Math.max(1, Math.round(img.naturalHeight * ratio));

          const canvas = document.createElement('canvas');
          canvas.width = targetW;
          canvas.height = targetH;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            URL.revokeObjectURL(url);
            resolve({ width: img.naturalWidth, height: img.naturalHeight });
            return;
          }
          ctx.drawImage(img, 0, 0, targetW, targetH);
          canvas.toBlob(
            async (blob) => {
              URL.revokeObjectURL(url);
              if (!blob) {
                resolve({ width: img.naturalWidth, height: img.naturalHeight });
                return;
              }
              const thumbBuffer = await blob.arrayBuffer();
              resolve({
                thumbBuffer,
                width: img.naturalWidth,
                height: img.naturalHeight,
              });
            },
            'image/jpeg',
            0.78
          );
        } catch {
          URL.revokeObjectURL(url);
          resolve({});
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve({});
      };
      img.src = url;
    });
  }

  if (file.type.startsWith('video/')) {
    return new Promise((resolve) => {
      const url = URL.createObjectURL(file);
      const video = document.createElement('video');
      video.preload = 'metadata';
      video.muted = true;
      video.playsInline = true;

      let settled = false;
      const finish = (result: {
        thumbBuffer?: ArrayBuffer;
        width?: number;
        height?: number;
        duration?: number;
      }) => {
        if (settled) return;
        settled = true;
        URL.revokeObjectURL(url);
        resolve(result);
      };

      const timeoutId = window.setTimeout(() => finish({}), 3500);

      video.onloadedmetadata = () => {
        const seekTime = Number.isFinite(video.duration) && video.duration > 0.5 ? Math.min(1, video.duration / 4) : 0;
        video.currentTime = seekTime;
      };

      video.onseeked = () => {
        window.clearTimeout(timeoutId);
        try {
          const vw = video.videoWidth || 480;
          const vh = video.videoHeight || 270;
          const maxDim = 420;
          const ratio = Math.min(1, maxDim / Math.max(vw, vh));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(vw * ratio));
          canvas.height = Math.max(1, Math.round(vh * ratio));
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            finish({ width: vw, height: vh, duration: video.duration || 0 });
            return;
          }
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          canvas.toBlob(
            async (blob) => {
              const thumbBuffer = blob ? await blob.arrayBuffer() : undefined;
              finish({
                thumbBuffer,
                width: vw,
                height: vh,
                duration: Number.isFinite(video.duration) ? video.duration : 0,
              });
            },
            'image/jpeg',
            0.75
          );
        } catch {
          finish({ duration: Number.isFinite(video.duration) ? video.duration : 0 });
        }
      };

      video.onerror = () => {
        window.clearTimeout(timeoutId);
        finish({});
      };

      video.src = url;
    });
  }

  return {};
}
