import { useCallback, useEffect, useRef, useState } from 'react';
import {
  decryptBuffer,
  encryptBuffer,
  formatRecoveryKeyForWrapping,
  generateMasterKey,
  generateMediaThumbnail,
  generateNonExtractableStorageKey,
  generateRecoveryKey,
  isPlatformBiometricAvailable,
  registerPlatformBiometric,
  sha256Hex,
  unwrapMasterKeyWithCryptoKey,
  unwrapMasterKeyWithSecret,
  verifyPlatformBiometric,
  wrapMasterKeyWithCryptoKey,
  wrapMasterKeyWithSecret,
} from '../services/vaultCrypto';
import { inferVaultCategory, stripEncryptedPayload, vaultDbService } from '../services/vaultDb';
import {
  downloadFileWithNativeFallback,
  isAndroidNativeBridgeAvailable,
} from '../utils/androidBridge';
import {
  AutoLockOption,
  IntruderAttemptRecord,
  VaultCategory,
  VaultConfigRecord,
  VaultFileMeta,
  VaultFileRecord,
  VaultFolder,
  VaultImportOutcome,
  VaultScope,
  VaultStorageSummary,
  VaultTheme,
} from '../types/vault';

const EMPTY_STORAGE: VaultStorageSummary = {
  totalFiles: 0,
  totalBytes: 0,
  photosCount: 0,
  photosBytes: 0,
  videosCount: 0,
  videosBytes: 0,
  documentsCount: 0,
  documentsBytes: 0,
  otherCount: 0,
  otherBytes: 0,
};

function computeLockoutMs(failedAttempts: number): number {
  if (failedAttempts < 3) return 0;
  if (failedAttempts < 5) return 15_000;
  if (failedAttempts < 7) return 60_000;
  return 300_000;
}

export function useVault(userName: string) {
  const [loading, setLoading] = useState(true);
  const [config, setConfig] = useState<VaultConfigRecord | null>(null);
  const [unlockedScope, setUnlockedScope] = useState<VaultScope | null>(null);
  const [files, setFiles] = useState<VaultFileMeta[]>([]);
  const [folders, setFolders] = useState<VaultFolder[]>([]);
  const [storageSummary, setStorageSummary] = useState<VaultStorageSummary>(EMPTY_STORAGE);
  const [intruderLogs, setIntruderLogs] = useState<IntruderAttemptRecord[]>([]);
  const [biometricSupported, setBiometricSupported] = useState(false);
  const [thumbUrls, setThumbUrls] = useState<Record<string, string>>({});

  // Master encryption key lives strictly in JS closure/ref while unlocked — never persisted raw
  const masterKeyRef = useRef<CryptoKey | null>(null);
  const thumbUrlsRef = useRef<Record<string, string>>({});
  const idleTimerRef = useRef<number | null>(null);

  const revokeAllThumbnails = useCallback(() => {
    const current = thumbUrlsRef.current;
    Object.values(current).forEach((url) => URL.revokeObjectURL(url));
    thumbUrlsRef.current = {};
    setThumbUrls({});
  }, []);

  const lockVault = useCallback(() => {
    masterKeyRef.current = null;
    setUnlockedScope(null);
    setFiles([]);
    setFolders([]);
    setStorageSummary(EMPTY_STORAGE);
    revokeAllThumbnails();
    if (idleTimerRef.current !== null) {
      window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
  }, [revokeAllThumbnails]);

  const loadConfigAndCapabilities = useCallback(async () => {
    setLoading(true);
    try {
      const [cfg, bioAvail, logs] = await Promise.all([
        vaultDbService.getConfig(),
        isPlatformBiometricAvailable(),
        vaultDbService.getIntruderLogs(),
      ]);
      setConfig(cfg ?? null);
      setBiometricSupported(bioAvail);
      setIntruderLogs(logs);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadConfigAndCapabilities();
    return () => {
      revokeAllThumbnails();
    };
  }, [loadConfigAndCapabilities, revokeAllThumbnails]);

  const hydrateUnlockedVault = useCallback(
    async (scope: VaultScope, masterKey: CryptoKey) => {
      const [fileRecords, scopeFolders, summary, logs] = await Promise.all([
        vaultDbService.getFileRecordsByScope(scope),
        vaultDbService.getFolders(scope),
        vaultDbService.getStorageSummary(scope),
        vaultDbService.getIntruderLogs(),
      ]);

      setFiles(fileRecords.map(stripEncryptedPayload));
      setFolders(scopeFolders);
      setStorageSummary(summary);
      setIntruderLogs(logs);

      // Decrypt thumbnails in memory only while unlocked
      revokeAllThumbnails();
      const nextThumbs: Record<string, string> = {};
      await Promise.all(
        fileRecords.map(async (rec) => {
          if (!rec.encryptedThumb || !rec.thumbIv) return;
          try {
            const decryptedThumb = await decryptBuffer(masterKey, rec.encryptedThumb, rec.thumbIv);
            const blob = new Blob([decryptedThumb], { type: 'image/jpeg' });
            nextThumbs[rec.id] = URL.createObjectURL(blob);
          } catch {
            // Skip unreadable thumbnail without breaking vault
          }
        })
      );
      thumbUrlsRef.current = nextThumbs;
      setThumbUrls(nextThumbs);
    },
    [revokeAllThumbnails]
  );

  // Auto-lock on background visibility change & inactivity timeout
  useEffect(() => {
    if (!unlockedScope || !config) return;

    const resetIdleTimer = () => {
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
        idleTimerRef.current = null;
      }
      if (config.autoLockOption === 'never' || config.autoLockOption === 'immediate') {
        return;
      }
      const seconds = Number(config.autoLockOption);
      if (!Number.isFinite(seconds) || seconds <= 0) return;
      idleTimerRef.current = window.setTimeout(() => {
        lockVault();
      }, seconds * 1000);
    };

    const handleVisibilityChange = () => {
      if (document.hidden && (config.lockOnBackground || config.autoLockOption === 'immediate')) {
        lockVault();
      }
    };

    const handlePageHide = () => {
      if (config.lockOnBackground || config.autoLockOption === 'immediate') {
        lockVault();
      }
    };

    resetIdleTimer();
    const activityEvents = ['pointerdown', 'keydown', 'touchstart', 'scroll'] as const;
    activityEvents.forEach((evt) => window.addEventListener(evt, resetIdleTimer, { passive: true }));
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', handlePageHide);

    return () => {
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
        idleTimerRef.current = null;
      }
      activityEvents.forEach((evt) => window.removeEventListener(evt, resetIdleTimer));
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', handlePageHide);
    };
  }, [unlockedScope, config, lockVault]);

  // ---- FIRST-TIME SETUP ----
  const setupVault = useCallback(
    async (params: {
      pin: string;
      pinLength: 4 | 6;
      enableBiometric: boolean;
      enableRecoveryKey: boolean;
    }): Promise<{ recoveryKey: string | null; biometricError?: string }> => {
      const masterKey = await generateMasterKey();
      const realWrapped = await wrapMasterKeyWithSecret(masterKey, params.pin);

      let recoveryKey: string | null = null;
      let recoveryFields: Pick<
        VaultConfigRecord,
        'recoveryEnabled' | 'recoverySalt' | 'recoveryWrappedKey' | 'recoveryWrappedKeyIv'
      > = { recoveryEnabled: false };

      if (params.enableRecoveryKey) {
        recoveryKey = generateRecoveryKey();
        const recWrapped = await wrapMasterKeyWithSecret(masterKey, recoveryKey);
        recoveryFields = {
          recoveryEnabled: true,
          recoverySalt: recWrapped.salt,
          recoveryWrappedKey: recWrapped.wrappedKey,
          recoveryWrappedKeyIv: recWrapped.iv,
        };
      }

      let biometricFields: Pick<
        VaultConfigRecord,
        'biometricEnabled' | 'biometricCredentialId' | 'biometricWrappedKey' | 'biometricWrappedKeyIv'
      > = { biometricEnabled: false };
      let biometricError: string | undefined;

      if (params.enableBiometric) {
        try {
          const credId = await registerPlatformBiometric(userName);
          const bioStorageKey = await generateNonExtractableStorageKey();
          const bioWrapped = await wrapMasterKeyWithCryptoKey(masterKey, bioStorageKey);
          await vaultDbService.saveBiometricStorageKey(bioStorageKey);
          biometricFields = {
            biometricEnabled: true,
            biometricCredentialId: credId,
            biometricWrappedKey: bioWrapped.wrappedKey,
            biometricWrappedKeyIv: bioWrapped.iv,
          };
        } catch (err) {
          biometricError =
            err instanceof Error
              ? err.message
              : 'Biometric setup could not be completed. Vault secured with PIN.';
        }
      }

      const now = Date.now();
      const newConfig: VaultConfigRecord = {
        id: 'primary',
        initialized: true,
        pinLength: params.pinLength,
        realSalt: realWrapped.salt,
        realWrappedKey: realWrapped.wrappedKey,
        realWrappedKeyIv: realWrapped.iv,
        ...recoveryFields,
        decoyEnabled: false,
        ...biometricFields,
        autoLockOption: '60',
        lockOnBackground: true,
        vaultTheme: 'obsidian-violet',
        failedAttempts: 0,
        lockoutUntil: 0,
        createdAt: now,
        updatedAt: now,
      };

      await vaultDbService.saveConfig(newConfig);
      setConfig(newConfig);
      masterKeyRef.current = masterKey;
      setUnlockedScope('real');
      await hydrateUnlockedVault('real', masterKey);

      return { recoveryKey, biometricError };
    },
    [userName, hydrateUnlockedVault]
  );

  // ---- UNLOCK WITH PIN (REAL OR DECOY) ----
  const unlockWithPin = useCallback(
    async (pin: string): Promise<{ ok: boolean; error?: string; scope?: VaultScope }> => {
      const currentConfig = config ?? (await vaultDbService.getConfig());
      if (!currentConfig) {
        return { ok: false, error: 'Vault has not been initialized yet.' };
      }

      const now = Date.now();
      if (currentConfig.lockoutUntil > now) {
        const remainingSec = Math.ceil((currentConfig.lockoutUntil - now) / 1000);
        await vaultDbService.logIntruderAttempt({
          timestamp: now,
          pinLengthEntered: pin.length,
          status: 'locked-out',
          note: `Attempt blocked during ${remainingSec}s rate-limit cooldown`,
        });
        const logs = await vaultDbService.getIntruderLogs();
        setIntruderLogs(logs);
        return {
          ok: false,
          error: `Too many failed attempts. Wait ${remainingSec}s before trying again.`,
        };
      }

      // 1. Try unwrapping Real Vault Master Key
      try {
        const realKey = await unwrapMasterKeyWithSecret(
          pin,
          currentConfig.realSalt,
          currentConfig.realWrappedKey,
          currentConfig.realWrappedKeyIv
        );
        const updatedCfg: VaultConfigRecord = {
          ...currentConfig,
          failedAttempts: 0,
          lockoutUntil: 0,
          updatedAt: Date.now(),
        };
        await vaultDbService.saveConfig(updatedCfg);
        setConfig(updatedCfg);
        masterKeyRef.current = realKey;
        setUnlockedScope('real');
        await hydrateUnlockedVault('real', realKey);
        return { ok: true, scope: 'real' };
      } catch {
        // Real key unwrap failed -> try Decoy if configured
      }

      // 2. Try unwrapping Decoy Vault Master Key
      if (
        currentConfig.decoyEnabled &&
        currentConfig.decoySalt &&
        currentConfig.decoyWrappedKey &&
        currentConfig.decoyWrappedKeyIv
      ) {
        try {
          const decoyKey = await unwrapMasterKeyWithSecret(
            pin,
            currentConfig.decoySalt,
            currentConfig.decoyWrappedKey,
            currentConfig.decoyWrappedKeyIv
          );
          const updatedCfg: VaultConfigRecord = {
            ...currentConfig,
            failedAttempts: 0,
            lockoutUntil: 0,
            updatedAt: Date.now(),
          };
          await vaultDbService.saveConfig(updatedCfg);
          setConfig(updatedCfg);
          masterKeyRef.current = decoyKey;
          setUnlockedScope('decoy');
          await hydrateUnlockedVault('decoy', decoyKey);
          return { ok: true, scope: 'decoy' };
        } catch {
          // Both failed
        }
      }

      // 3. Failed attempt -> rate limit & log (never log entered PIN!)
      const nextFailed = currentConfig.failedAttempts + 1;
      const lockoutMs = computeLockoutMs(nextFailed);
      const nextLockoutUntil = lockoutMs > 0 ? now + lockoutMs : 0;

      const updatedCfg: VaultConfigRecord = {
        ...currentConfig,
        failedAttempts: nextFailed,
        lockoutUntil: nextLockoutUntil,
        updatedAt: now,
      };
      await Promise.all([
        vaultDbService.saveConfig(updatedCfg),
        vaultDbService.logIntruderAttempt({
          timestamp: now,
          pinLengthEntered: pin.length,
          status: lockoutMs > 0 ? 'locked-out' : 'failed',
          note:
            lockoutMs > 0
              ? `Incorrect PIN (#${nextFailed}) triggered ${Math.round(lockoutMs / 1000)}s cooldown`
              : `Incorrect PIN attempt (#${nextFailed})`,
        }),
      ]);

      setConfig(updatedCfg);
      const logs = await vaultDbService.getIntruderLogs();
      setIntruderLogs(logs);

      if (lockoutMs > 0) {
        return {
          ok: false,
          error: `Incorrect PIN. Vault rate-limited for ${Math.round(lockoutMs / 1000)} seconds.`,
        };
      }
      return {
        ok: false,
        error: `Incorrect PIN. Attempt ${nextFailed}.`,
      };
    },
    [config, hydrateUnlockedVault]
  );

  // ---- UNLOCK WITH BIOMETRICS (WEBAUTHN + NON-EXTRACTABLE KEY) ----
  const unlockWithBiometric = useCallback(async (): Promise<{ ok: boolean; error?: string }> => {
    const currentConfig = config ?? (await vaultDbService.getConfig());
    if (
      !currentConfig?.biometricEnabled ||
      !currentConfig.biometricCredentialId ||
      !currentConfig.biometricWrappedKey ||
      !currentConfig.biometricWrappedKeyIv
    ) {
      return { ok: false, error: 'Biometric authentication is not enabled for this vault.' };
    }

    const now = Date.now();
    if (currentConfig.lockoutUntil > now) {
      const remainingSec = Math.ceil((currentConfig.lockoutUntil - now) / 1000);
      return {
        ok: false,
        error: `Vault is rate-limited. Wait ${remainingSec}s before unlocking.`,
      };
    }

    try {
      const verified = await verifyPlatformBiometric(currentConfig.biometricCredentialId);
      if (!verified) {
        return { ok: false, error: 'Biometric verification was not completed.' };
      }

      const bioStorageKey = await vaultDbService.getBiometricStorageKey();
      if (!bioStorageKey) {
        return {
          ok: false,
          error: 'Biometric key unavailable in browser storage. Please unlock using your PIN.',
        };
      }

      const realKey = await unwrapMasterKeyWithCryptoKey(
        bioStorageKey,
        currentConfig.biometricWrappedKey,
        currentConfig.biometricWrappedKeyIv
      );

      const updatedCfg: VaultConfigRecord = {
        ...currentConfig,
        failedAttempts: 0,
        lockoutUntil: 0,
        updatedAt: Date.now(),
      };
      await vaultDbService.saveConfig(updatedCfg);
      setConfig(updatedCfg);
      masterKeyRef.current = realKey;
      setUnlockedScope('real');
      await hydrateUnlockedVault('real', realKey);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : 'Biometric unlock failed or was cancelled. Enter your PIN.',
      };
    }
  }, [config, hydrateUnlockedVault]);

  // ---- RECOVERY KEY UNLOCK + PIN RESET ----
  const recoverVaultWithKey = useCallback(
    async (
      rawRecoveryInput: string,
      newPin: string,
      newPinLength: 4 | 6
    ): Promise<{ ok: boolean; error?: string }> => {
      const currentConfig = config ?? (await vaultDbService.getConfig());
      if (
        !currentConfig?.recoveryEnabled ||
        !currentConfig.recoverySalt ||
        !currentConfig.recoveryWrappedKey ||
        !currentConfig.recoveryWrappedKeyIv
      ) {
        return { ok: false, error: 'No recovery key is configured for this vault.' };
      }

      const formatted = formatRecoveryKeyForWrapping(rawRecoveryInput);
      try {
        const realKey = await unwrapMasterKeyWithSecret(
          formatted,
          currentConfig.recoverySalt,
          currentConfig.recoveryWrappedKey,
          currentConfig.recoveryWrappedKeyIv
        );

        const newWrapped = await wrapMasterKeyWithSecret(realKey, newPin);
        const updatedCfg: VaultConfigRecord = {
          ...currentConfig,
          pinLength: newPinLength,
          realSalt: newWrapped.salt,
          realWrappedKey: newWrapped.wrappedKey,
          realWrappedKeyIv: newWrapped.iv,
          failedAttempts: 0,
          lockoutUntil: 0,
          updatedAt: Date.now(),
        };
        await vaultDbService.saveConfig(updatedCfg);
        setConfig(updatedCfg);
        masterKeyRef.current = realKey;
        setUnlockedScope('real');
        await hydrateUnlockedVault('real', realKey);
        return { ok: true };
      } catch {
        return { ok: false, error: 'Invalid Recovery Key. Decryption failed.' };
      }
    },
    [config, hydrateUnlockedVault]
  );

  // ---- SAFE IMPORT WITH ENCRYPT + READBACK VERIFICATION ----
  const importFiles = useCallback(
    async (
      selectedFiles: File[],
      categoryOverride?: VaultCategory,
      folderId: string | null = null
    ): Promise<VaultImportOutcome> => {
      const masterKey = masterKeyRef.current;
      const scope = unlockedScope;
      if (!masterKey || !scope) {
        throw new Error('Vault is locked. Unlock before importing files.');
      }

      const imported: VaultFileMeta[] = [];
      const failed: { fileName: string; reason: string }[] = [];

      for (const file of selectedFiles) {
        const fileId = `vf_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
        try {
          // Step 1 & 2: Read original file safely
          const plainBuffer = await file.arrayBuffer();
          const originalSha256 = await sha256Hex(plainBuffer);
          const category = categoryOverride ?? inferVaultCategory(file);

          // Step 3: Encrypt file & private thumbnail (if media)
          const [{ iv, encryptedData }, mediaInfo] = await Promise.all([
            encryptBuffer(masterKey, plainBuffer),
            generateMediaThumbnail(file),
          ]);

          let encryptedThumb: ArrayBuffer | undefined;
          let thumbIv: Uint8Array | undefined;
          if (mediaInfo.thumbBuffer) {
            const encThumb = await encryptBuffer(masterKey, mediaInfo.thumbBuffer);
            encryptedThumb = encThumb.encryptedData;
            thumbIv = encThumb.iv;
          }

          const record: VaultFileRecord = {
            id: fileId,
            scope,
            category,
            folderId: category === 'documents' || category === 'other' ? folderId : null,
            name: file.name || `vault_item_${Date.now()}`,
            mimeType: file.type || 'application/octet-stream',
            size: file.size || plainBuffer.byteLength,
            originalSha256,
            encryptedData,
            iv,
            encryptedThumb,
            thumbIv,
            duration: mediaInfo.duration,
            width: mediaInfo.width,
            height: mediaInfo.height,
            verified: false,
            addedAt: Date.now(),
          };

          // Step 4: Persist encrypted record in private IndexedDB store
          await vaultDbService.saveFileRecord(record);

          // Step 5: Verify encrypted record is readable and decryptable to matching SHA-256
          const stored = await vaultDbService.getFileRecordById(fileId);
          if (!stored) {
            throw new Error('Encrypted file could not be read back from storage.');
          }
          const verifiedPlain = await decryptBuffer(masterKey, stored.encryptedData, stored.iv);
          const verifiedHash = await sha256Hex(verifiedPlain);
          if (verifiedHash !== originalSha256) {
            await vaultDbService.deleteFile(fileId);
            throw new Error('Integrity verification mismatch after encryption.');
          }

          const verifiedRecord: VaultFileRecord = { ...stored, verified: true };
          await vaultDbService.saveFileRecord(verifiedRecord);
          imported.push(stripEncryptedPayload(verifiedRecord));
        } catch (err) {
          // Roll back any partial record if verification failed; original file remains safe
          await vaultDbService.deleteFile(fileId).catch(() => {});
          failed.push({
            fileName: file.name || 'Unnamed file',
            reason: err instanceof Error ? err.message : 'Encryption or storage error.',
          });
        }
      }

      await hydrateUnlockedVault(scope, masterKey);
      return { imported, failed };
    },
    [unlockedScope, hydrateUnlockedVault]
  );

  // ---- DECRYPT FILE IN MEMORY FOR PRIVATE VIEWING ----
  const decryptFileForViewing = useCallback(
    async (
      fileId: string
    ): Promise<{
      blob: Blob;
      blobUrl: string;
      record: VaultFileRecord;
      revoke: () => void;
    }> => {
      const masterKey = masterKeyRef.current;
      const scope = unlockedScope;
      if (!masterKey || !scope) {
        throw new Error('Vault is locked.');
      }
      const record = await vaultDbService.getFileRecordById(fileId);
      if (!record || record.scope !== scope) {
        throw new Error('Encrypted file not found in active vault.');
      }

      const plainBuffer = await decryptBuffer(masterKey, record.encryptedData, record.iv);
      const digest = await sha256Hex(plainBuffer);
      if (digest !== record.originalSha256) {
        throw new Error('File integrity check failed during decryption.');
      }

      const viewedAt = Date.now();
      await vaultDbService.updateFileMetadata(record.id, { lastViewedAt: viewedAt });
      setFiles((prev) =>
        prev.map((f) => (f.id === record.id ? { ...f, lastViewedAt: viewedAt } : f))
      );

      const blob = new Blob([plainBuffer], { type: record.mimeType || 'application/octet-stream' });
      const blobUrl = URL.createObjectURL(blob);
      return {
        blob,
        blobUrl,
        record: { ...record, lastViewedAt: viewedAt },
        revoke: () => URL.revokeObjectURL(blobUrl),
      };
    },
    [unlockedScope]
  );

  // ---- SAFE RESTORE (DECRYPT + INTEGRITY VERIFY + SAVE) ----
  const restoreFiles = useCallback(
    async (
      fileIds: string[]
    ): Promise<{ restored: number; failed: { name: string; reason: string }[] }> => {
      const masterKey = masterKeyRef.current;
      const scope = unlockedScope;
      if (!masterKey || !scope) {
        throw new Error('Vault is locked.');
      }

      let restored = 0;
      const failed: { name: string; reason: string }[] = [];

      for (const id of fileIds) {
        const record = await vaultDbService.getFileRecordById(id);
        if (!record || record.scope !== scope) {
          failed.push({ name: id, reason: 'File record missing.' });
          continue;
        }
        try {
          // Decrypt and verify integrity BEFORE saving
          const plainBuffer = await decryptBuffer(masterKey, record.encryptedData, record.iv);
          const digest = await sha256Hex(plainBuffer);
          if (digest !== record.originalSha256) {
            throw new Error('Decrypted file failed SHA-256 integrity check.');
          }
          const blob = new Blob([plainBuffer], {
            type: record.mimeType || 'application/octet-stream',
          });

          const pickerWindow = window as unknown as {
            showSaveFilePicker?: (opts?: { suggestedName?: string }) => Promise<{
              createWritable: () => Promise<{
                write: (data: Blob) => Promise<void>;
                close: () => Promise<void>;
              }>;
            }>;
          };

          if (
            !isAndroidNativeBridgeAvailable() &&
            fileIds.length === 1 &&
            typeof pickerWindow.showSaveFilePicker === 'function'
          ) {
            try {
              const handle = await pickerWindow.showSaveFilePicker({
                suggestedName: record.name,
              });
              const writable = await handle.createWritable();
              await writable.write(blob);
              await writable.close();
              restored += 1;
              continue;
            } catch (pickerErr) {
              if (pickerErr instanceof DOMException && pickerErr.name === 'AbortError') {
                failed.push({ name: record.name, reason: 'Save cancelled by user.' });
                continue;
              }
              // Fall back to standard download anchor if picker fails
            }
          }

          await downloadFileWithNativeFallback(
            blob,
            record.name,
            record.mimeType || 'application/octet-stream'
          );
          restored += 1;
        } catch (err) {
          failed.push({
            name: record.name,
            reason: err instanceof Error ? err.message : 'Restore failed.',
          });
        }
      }

      return { restored, failed };
    },
    [unlockedScope]
  );

  // ---- DELETE / RENAME / FOLDER OPERATIONS ----
  const deleteVaultFiles = useCallback(
    async (fileIds: string[]) => {
      const masterKey = masterKeyRef.current;
      const scope = unlockedScope;
      if (!masterKey || !scope) return;
      await vaultDbService.deleteFilesBulk(fileIds);
      await hydrateUnlockedVault(scope, masterKey);
    },
    [unlockedScope, hydrateUnlockedVault]
  );

  const renameVaultFile = useCallback(
    async (fileId: string, newName: string) => {
      const masterKey = masterKeyRef.current;
      const scope = unlockedScope;
      if (!masterKey || !scope || !newName.trim()) return;
      await vaultDbService.updateFileMetadata(fileId, { name: newName.trim() });
      await hydrateUnlockedVault(scope, masterKey);
    },
    [unlockedScope, hydrateUnlockedVault]
  );

  const moveFilesToFolder = useCallback(
    async (fileIds: string[], targetFolderId: string | null) => {
      const masterKey = masterKeyRef.current;
      const scope = unlockedScope;
      if (!masterKey || !scope) return;
      await Promise.all(
        fileIds.map((id) => vaultDbService.updateFileMetadata(id, { folderId: targetFolderId }))
      );
      await hydrateUnlockedVault(scope, masterKey);
    },
    [unlockedScope, hydrateUnlockedVault]
  );

  const createFolder = useCallback(
    async (category: 'documents' | 'other', name: string) => {
      const masterKey = masterKeyRef.current;
      const scope = unlockedScope;
      if (!masterKey || !scope || !name.trim()) return;
      const folder: VaultFolder = {
        id: `vfld_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        scope,
        category,
        name: name.trim(),
        createdAt: Date.now(),
      };
      await vaultDbService.saveFolder(folder);
      await hydrateUnlockedVault(scope, masterKey);
    },
    [unlockedScope, hydrateUnlockedVault]
  );

  const deleteFolder = useCallback(
    async (folderId: string) => {
      const masterKey = masterKeyRef.current;
      const scope = unlockedScope;
      if (!masterKey || !scope) return;
      await vaultDbService.deleteFolder(folderId, scope);
      await hydrateUnlockedVault(scope, masterKey);
    },
    [unlockedScope, hydrateUnlockedVault]
  );

  // ---- SETTINGS MANAGEMENT (REAL VAULT ONLY FOR SECURITY MUTATIONS) ----
  const changePin = useCallback(
    async (
      currentPin: string,
      newPin: string,
      newPinLength: 4 | 6
    ): Promise<{ ok: boolean; error?: string }> => {
      if (!config || unlockedScope !== 'real') {
        return { ok: false, error: 'Real Vault must be unlocked to change primary PIN.' };
      }
      try {
        const verifiedKey = await unwrapMasterKeyWithSecret(
          currentPin,
          config.realSalt,
          config.realWrappedKey,
          config.realWrappedKeyIv
        );
        // Ensure new PIN does not collide with Decoy PIN
        if (config.decoyEnabled && config.decoySalt && config.decoyWrappedKey && config.decoyWrappedKeyIv) {
          try {
            await unwrapMasterKeyWithSecret(
              newPin,
              config.decoySalt,
              config.decoyWrappedKey,
              config.decoyWrappedKeyIv
            );
            return {
              ok: false,
              error: 'Primary PIN cannot be identical to your Fake Vault (Decoy) PIN.',
            };
          } catch {
            // Good — distinct from decoy PIN
          }
        }
        const rewrapped = await wrapMasterKeyWithSecret(verifiedKey, newPin);
        const updated: VaultConfigRecord = {
          ...config,
          pinLength: newPinLength,
          realSalt: rewrapped.salt,
          realWrappedKey: rewrapped.wrappedKey,
          realWrappedKeyIv: rewrapped.iv,
          updatedAt: Date.now(),
        };
        await vaultDbService.saveConfig(updated);
        setConfig(updated);
        return { ok: true };
      } catch {
        return { ok: false, error: 'Current PIN is incorrect.' };
      }
    },
    [config, unlockedScope]
  );

  const toggleBiometric = useCallback(
    async (enable: boolean): Promise<{ ok: boolean; error?: string }> => {
      if (!config || unlockedScope !== 'real' || !masterKeyRef.current) {
        return { ok: false, error: 'Unlock primary vault first.' };
      }
      if (!enable) {
        await vaultDbService.clearBiometricStorageKey();
        const updated: VaultConfigRecord = {
          ...config,
          biometricEnabled: false,
          biometricCredentialId: undefined,
          biometricWrappedKey: undefined,
          biometricWrappedKeyIv: undefined,
          updatedAt: Date.now(),
        };
        await vaultDbService.saveConfig(updated);
        setConfig(updated);
        return { ok: true };
      }

      try {
        const credId = await registerPlatformBiometric(userName);
        const bioStorageKey = await generateNonExtractableStorageKey();
        const bioWrapped = await wrapMasterKeyWithCryptoKey(masterKeyRef.current, bioStorageKey);
        await vaultDbService.saveBiometricStorageKey(bioStorageKey);
        const updated: VaultConfigRecord = {
          ...config,
          biometricEnabled: true,
          biometricCredentialId: credId,
          biometricWrappedKey: bioWrapped.wrappedKey,
          biometricWrappedKeyIv: bioWrapped.iv,
          updatedAt: Date.now(),
        };
        await vaultDbService.saveConfig(updated);
        setConfig(updated);
        return { ok: true };
      } catch (err) {
        return {
          ok: false,
          error:
            err instanceof Error
              ? err.message
              : 'Could not enable platform biometrics on this device.',
        };
      }
    },
    [config, unlockedScope, userName]
  );

  const updateAutoLock = useCallback(
    async (autoLockOption: AutoLockOption, lockOnBackground: boolean) => {
      if (!config) return;
      const updated: VaultConfigRecord = {
        ...config,
        autoLockOption,
        lockOnBackground,
        updatedAt: Date.now(),
      };
      await vaultDbService.saveConfig(updated);
      setConfig(updated);
    },
    [config]
  );

  const updateVaultTheme = useCallback(
    async (vaultTheme: VaultTheme) => {
      if (!config) return;
      const updated: VaultConfigRecord = {
        ...config,
        vaultTheme,
        updatedAt: Date.now(),
      };
      await vaultDbService.saveConfig(updated);
      setConfig(updated);
    },
    [config]
  );

  const regenerateRecoveryKey = useCallback(
    async (currentPin: string): Promise<{ ok: boolean; recoveryKey?: string; error?: string }> => {
      if (!config || unlockedScope !== 'real') {
        return { ok: false, error: 'Unlock primary vault first.' };
      }
      try {
        const masterKey = await unwrapMasterKeyWithSecret(
          currentPin,
          config.realSalt,
          config.realWrappedKey,
          config.realWrappedKeyIv
        );
        const newRecoveryKey = generateRecoveryKey();
        const wrapped = await wrapMasterKeyWithSecret(masterKey, newRecoveryKey);
        const updated: VaultConfigRecord = {
          ...config,
          recoveryEnabled: true,
          recoverySalt: wrapped.salt,
          recoveryWrappedKey: wrapped.wrappedKey,
          recoveryWrappedKeyIv: wrapped.iv,
          updatedAt: Date.now(),
        };
        await vaultDbService.saveConfig(updated);
        setConfig(updated);
        return { ok: true, recoveryKey: newRecoveryKey };
      } catch {
        return { ok: false, error: 'Incorrect current PIN.' };
      }
    },
    [config, unlockedScope]
  );

  const disableRecoveryKey = useCallback(
    async (currentPin: string): Promise<{ ok: boolean; error?: string }> => {
      if (!config || unlockedScope !== 'real') {
        return { ok: false, error: 'Unlock primary vault first.' };
      }
      try {
        await unwrapMasterKeyWithSecret(
          currentPin,
          config.realSalt,
          config.realWrappedKey,
          config.realWrappedKeyIv
        );
        const updated: VaultConfigRecord = {
          ...config,
          recoveryEnabled: false,
          recoverySalt: undefined,
          recoveryWrappedKey: undefined,
          recoveryWrappedKeyIv: undefined,
          updatedAt: Date.now(),
        };
        await vaultDbService.saveConfig(updated);
        setConfig(updated);
        return { ok: true };
      } catch {
        return { ok: false, error: 'Incorrect current PIN.' };
      }
    },
    [config, unlockedScope]
  );

  const configureDecoyMode = useCallback(
    async (decoyPin: string, realPinVerify: string): Promise<{ ok: boolean; error?: string }> => {
      if (!config || unlockedScope !== 'real') {
        return { ok: false, error: 'Unlock primary vault to configure Fake Vault.' };
      }
      if (decoyPin === realPinVerify) {
        return { ok: false, error: 'Decoy PIN must be different from your primary PIN.' };
      }
      try {
        await unwrapMasterKeyWithSecret(
          realPinVerify,
          config.realSalt,
          config.realWrappedKey,
          config.realWrappedKeyIv
        );
      } catch {
        return { ok: false, error: 'Primary PIN verification failed.' };
      }

      // Reuse existing decoy key if re-wrapping, else generate fresh 256-bit decoy key
      const decoyKey = await generateMasterKey();
      // If previously enabled with files, warn or clear old decoy files on new key
      await vaultDbService.clearScopeFiles('decoy');
      const wrapped = await wrapMasterKeyWithSecret(decoyKey, decoyPin);
      const updated: VaultConfigRecord = {
        ...config,
        decoyEnabled: true,
        decoyPinLength: decoyPin.length === 6 ? 6 : 4,
        decoySalt: wrapped.salt,
        decoyWrappedKey: wrapped.wrappedKey,
        decoyWrappedKeyIv: wrapped.iv,
        updatedAt: Date.now(),
      };
      await vaultDbService.saveConfig(updated);
      setConfig(updated);
      return { ok: true };
    },
    [config, unlockedScope]
  );

  const disableDecoyMode = useCallback(async () => {
    if (!config || unlockedScope !== 'real') return;
    await vaultDbService.clearScopeFiles('decoy');
    const updated: VaultConfigRecord = {
      ...config,
      decoyEnabled: false,
      decoyPinLength: undefined,
      decoySalt: undefined,
      decoyWrappedKey: undefined,
      decoyWrappedKeyIv: undefined,
      updatedAt: Date.now(),
    };
    await vaultDbService.saveConfig(updated);
    setConfig(updated);
  }, [config, unlockedScope]);

  const clearIntruderLogs = useCallback(async () => {
    await vaultDbService.clearIntruderLogs();
    setIntruderLogs([]);
  }, []);

  const clearCurrentScopeVault = useCallback(async () => {
    const scope = unlockedScope;
    const masterKey = masterKeyRef.current;
    if (!scope || !masterKey) return;
    await vaultDbService.clearScopeFiles(scope);
    await hydrateUnlockedVault(scope, masterKey);
  }, [unlockedScope, hydrateUnlockedVault]);

  const resetEntireVault = useCallback(async () => {
    lockVault();
    await vaultDbService.clearEntireVault();
    setConfig(null);
    setIntruderLogs([]);
  }, [lockVault]);

  return {
    loading,
    config,
    isInitialized: Boolean(config?.initialized),
    isLocked: unlockedScope === null,
    unlockedScope,
    files,
    folders,
    storageSummary,
    intruderLogs,
    biometricSupported,
    thumbUrls,
    setupVault,
    unlockWithPin,
    unlockWithBiometric,
    recoverVaultWithKey,
    lockVault,
    importFiles,
    decryptFileForViewing,
    restoreFiles,
    deleteVaultFiles,
    renameVaultFile,
    moveFilesToFolder,
    createFolder,
    deleteFolder,
    changePin,
    toggleBiometric,
    updateAutoLock,
    updateVaultTheme,
    regenerateRecoveryKey,
    disableRecoveryKey,
    configureDecoyMode,
    disableDecoyMode,
    clearIntruderLogs,
    clearCurrentScopeVault,
    resetEntireVault,
  };
}
