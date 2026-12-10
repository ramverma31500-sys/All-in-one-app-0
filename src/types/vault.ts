export type VaultScope = 'real' | 'decoy';

export type VaultCategory = 'photos' | 'videos' | 'documents' | 'other';

export type VaultSubView = 'home' | 'photos' | 'videos' | 'documents' | 'other' | 'settings';

export type VaultTheme = 'obsidian-violet' | 'midnight-blue' | 'amoled-black';

export type AutoLockOption = 'immediate' | '30' | '60' | '300' | '900' | 'never';

export interface WrappedKeyBundle {
  salt: Uint8Array;
  wrappedKey: ArrayBuffer;
  iv: Uint8Array;
}

export interface VaultConfigRecord {
  id: 'primary';
  initialized: boolean;
  pinLength: 4 | 6;
  realSalt: Uint8Array;
  realWrappedKey: ArrayBuffer;
  realWrappedKeyIv: Uint8Array;

  recoveryEnabled: boolean;
  recoverySalt?: Uint8Array;
  recoveryWrappedKey?: ArrayBuffer;
  recoveryWrappedKeyIv?: Uint8Array;

  decoyEnabled: boolean;
  decoyPinLength?: 4 | 6;
  decoySalt?: Uint8Array;
  decoyWrappedKey?: ArrayBuffer;
  decoyWrappedKeyIv?: Uint8Array;

  biometricEnabled: boolean;
  biometricCredentialId?: string;
  biometricWrappedKey?: ArrayBuffer;
  biometricWrappedKeyIv?: Uint8Array;

  autoLockOption: AutoLockOption;
  lockOnBackground: boolean;
  vaultTheme: VaultTheme;
  failedAttempts: number;
  lockoutUntil: number;
  createdAt: number;
  updatedAt: number;
}

export interface VaultFolder {
  id: string;
  scope: VaultScope;
  category: 'documents' | 'other';
  name: string;
  createdAt: number;
}

export interface VaultFileRecord {
  id: string;
  scope: VaultScope;
  category: VaultCategory;
  folderId: string | null;
  name: string;
  mimeType: string;
  size: number;
  originalSha256: string;
  encryptedData: ArrayBuffer;
  iv: Uint8Array;
  encryptedThumb?: ArrayBuffer;
  thumbIv?: Uint8Array;
  duration?: number;
  width?: number;
  height?: number;
  verified: boolean;
  addedAt: number;
  lastViewedAt?: number;
}

export type VaultFileMeta = Omit<VaultFileRecord, 'encryptedData' | 'iv' | 'encryptedThumb' | 'thumbIv'> & {
  hasThumbnail: boolean;
};

export interface IntruderAttemptRecord {
  id: string;
  timestamp: number;
  pinLengthEntered: number;
  status: 'failed' | 'locked-out';
  note: string;
}

export interface VaultStorageSummary {
  totalFiles: number;
  totalBytes: number;
  photosCount: number;
  photosBytes: number;
  videosCount: number;
  videosBytes: number;
  documentsCount: number;
  documentsBytes: number;
  otherCount: number;
  otherBytes: number;
}

export interface VaultImportOutcome {
  imported: VaultFileMeta[];
  failed: { fileName: string; reason: string }[];
}
