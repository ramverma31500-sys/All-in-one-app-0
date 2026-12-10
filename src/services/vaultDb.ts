import {
  IntruderAttemptRecord,
  VaultCategory,
  VaultConfigRecord,
  VaultFileMeta,
  VaultFileRecord,
  VaultFolder,
  VaultScope,
  VaultStorageSummary,
} from '../types/vault';

const VAULT_DB_NAME = 'all_in_one_vault_db';
const VAULT_DB_VERSION = 1;

const STORES = {
  META: 'meta',
  KEYSTORE: 'keystore',
  FOLDERS: 'folders',
  FILES: 'files',
  INTRUDERS: 'intruders',
} as const;

function openVaultDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(VAULT_DB_NAME, VAULT_DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORES.META)) {
        db.createObjectStore(STORES.META, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORES.KEYSTORE)) {
        db.createObjectStore(STORES.KEYSTORE, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORES.FOLDERS)) {
        const folderStore = db.createObjectStore(STORES.FOLDERS, { keyPath: 'id' });
        folderStore.createIndex('scope', 'scope', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.FILES)) {
        const fileStore = db.createObjectStore(STORES.FILES, { keyPath: 'id' });
        fileStore.createIndex('scope', 'scope', { unique: false });
        fileStore.createIndex('addedAt', 'addedAt', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.INTRUDERS)) {
        const intruderStore = db.createObjectStore(STORES.INTRUDERS, { keyPath: 'id' });
        intruderStore.createIndex('timestamp', 'timestamp', { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Failed to open Private Vault database'));
  });
}

function runTx<T>(
  storeName: string,
  mode: IDBTransactionMode,
  executor: (store: IDBObjectStore) => IDBRequest<T>
): Promise<T> {
  return openVaultDB().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        let settled = false;
        let resultValue: T;
        let hasResult = false;
        const tx = db.transaction(storeName, mode);
        const store = tx.objectStore(storeName);
        const req = executor(store);

        const fail = (err: unknown) => {
          if (settled) return;
          settled = true;
          try {
            db.close();
          } catch {
            // ignore
          }
          reject(err instanceof Error ? err : new Error('Vault IndexedDB request failed'));
        };

        req.onsuccess = () => {
          resultValue = req.result;
          hasResult = true;
        };
        req.onerror = () => fail(req.error);
        tx.oncomplete = () => {
          if (settled) return;
          settled = true;
          try {
            db.close();
          } catch {
            // ignore
          }
          resolve(hasResult ? resultValue : (undefined as T));
        };
        tx.onerror = () => fail(tx.error);
        tx.onabort = () => fail(tx.error || new Error('Vault IndexedDB transaction aborted'));
      })
  );
}

export function stripEncryptedPayload(record: VaultFileRecord): VaultFileMeta {
  const {
    encryptedData: _ed,
    iv: _iv,
    encryptedThumb: _et,
    thumbIv: _tiv,
    ...rest
  } = record;
  return {
    ...rest,
    hasThumbnail: Boolean(record.encryptedThumb && record.thumbIv),
  };
}

export const vaultDbService = {
  // ---- CONFIG ----
  async getConfig(): Promise<VaultConfigRecord | undefined> {
    return runTx<VaultConfigRecord | undefined>(STORES.META, 'readonly', (s) =>
      s.get('primary')
    );
  },

  async saveConfig(config: VaultConfigRecord): Promise<void> {
    await runTx(STORES.META, 'readwrite', (s) => s.put(config));
  },

  // ---- NON-EXTRACTABLE BIOMETRIC KEYSTORE ----
  async saveBiometricStorageKey(key: CryptoKey): Promise<void> {
    await runTx(STORES.KEYSTORE, 'readwrite', (s) => s.put({ id: 'biometric-key', key }));
  },

  async getBiometricStorageKey(): Promise<CryptoKey | undefined> {
    const rec = await runTx<{ id: string; key: CryptoKey } | undefined>(
      STORES.KEYSTORE,
      'readonly',
      (s) => s.get('biometric-key')
    );
    return rec?.key;
  },

  async clearBiometricStorageKey(): Promise<void> {
    await runTx(STORES.KEYSTORE, 'readwrite', (s) => s.delete('biometric-key'));
  },

  // ---- FOLDERS ----
  async getFolders(scope: VaultScope): Promise<VaultFolder[]> {
    const all = await runTx<VaultFolder[]>(STORES.FOLDERS, 'readonly', (s) => s.getAll());
    return all
      .filter((f) => f.scope === scope)
      .sort((a, b) => a.name.localeCompare(b.name));
  },

  async saveFolder(folder: VaultFolder): Promise<void> {
    await runTx(STORES.FOLDERS, 'readwrite', (s) => s.put(folder));
  },

  async deleteFolder(folderId: string, scope: VaultScope): Promise<void> {
    // Move any files inside the folder back to root (folderId = null) safely
    const files = await this.getFileRecordsByScope(scope);
    const affected = files.filter((f) => f.folderId === folderId);
    const db = await openVaultDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction([STORES.FILES, STORES.FOLDERS], 'readwrite');
      const fileStore = tx.objectStore(STORES.FILES);
      affected.forEach((f) => fileStore.put({ ...f, folderId: null }));
      tx.objectStore(STORES.FOLDERS).delete(folderId);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  },

  // ---- FILES ----
  async getFileRecordsByScope(scope: VaultScope): Promise<VaultFileRecord[]> {
    const all = await runTx<VaultFileRecord[]>(STORES.FILES, 'readonly', (s) => s.getAll());
    return all.filter((f) => f.scope === scope).sort((a, b) => b.addedAt - a.addedAt);
  },

  async getFileMetasByScope(scope: VaultScope): Promise<VaultFileMeta[]> {
    const records = await this.getFileRecordsByScope(scope);
    return records.map(stripEncryptedPayload);
  },

  async getFileRecordById(id: string): Promise<VaultFileRecord | undefined> {
    return runTx<VaultFileRecord | undefined>(STORES.FILES, 'readonly', (s) => s.get(id));
  },

  async saveFileRecord(record: VaultFileRecord): Promise<void> {
    await runTx(STORES.FILES, 'readwrite', (s) => s.put(record));
  },

  async updateFileMetadata(
    id: string,
    patch: Partial<Pick<VaultFileRecord, 'name' | 'folderId' | 'lastViewedAt' | 'verified' | 'category'>>
  ): Promise<void> {
    const existing = await this.getFileRecordById(id);
    if (!existing) return;
    await this.saveFileRecord({ ...existing, ...patch });
  },

  async deleteFile(id: string): Promise<void> {
    await runTx(STORES.FILES, 'readwrite', (s) => s.delete(id));
  },

  async deleteFilesBulk(ids: string[]): Promise<void> {
    if (ids.length === 0) return;
    const db = await openVaultDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORES.FILES, 'readwrite');
      const store = tx.objectStore(STORES.FILES);
      ids.forEach((id) => store.delete(id));
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  },

  async getStorageSummary(scope: VaultScope): Promise<VaultStorageSummary> {
    const files = await this.getFileMetasByScope(scope);
    const summary: VaultStorageSummary = {
      totalFiles: files.length,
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

    for (const file of files) {
      summary.totalBytes += file.size;
      if (file.category === 'photos') {
        summary.photosCount += 1;
        summary.photosBytes += file.size;
      } else if (file.category === 'videos') {
        summary.videosCount += 1;
        summary.videosBytes += file.size;
      } else if (file.category === 'documents') {
        summary.documentsCount += 1;
        summary.documentsBytes += file.size;
      } else {
        summary.otherCount += 1;
        summary.otherBytes += file.size;
      }
    }
    return summary;
  },

  // ---- INTRUDER LOGS (Never logs PINs, keys, or file data) ----
  async logIntruderAttempt(attempt: Omit<IntruderAttemptRecord, 'id'>): Promise<void> {
    const entry: IntruderAttemptRecord = {
      ...attempt,
      id: `intr_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    };
    await runTx(STORES.INTRUDERS, 'readwrite', (s) => s.put(entry));

    const all = await runTx<IntruderAttemptRecord[]>(STORES.INTRUDERS, 'readonly', (s) => s.getAll());
    if (all.length > 50) {
      const sorted = all.sort((a, b) => b.timestamp - a.timestamp);
      const stale = sorted.slice(50);
      const db = await openVaultDB();
      await new Promise<void>((resolve) => {
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          try {
            db.close();
          } catch {
            // ignore
          }
          resolve();
        };
        const tx = db.transaction(STORES.INTRUDERS, 'readwrite');
        const store = tx.objectStore(STORES.INTRUDERS);
        stale.forEach((s) => store.delete(s.id));
        tx.oncomplete = finish;
        tx.onerror = finish;
        tx.onabort = finish;
      });
    }
  },

  async getIntruderLogs(): Promise<IntruderAttemptRecord[]> {
    const all = await runTx<IntruderAttemptRecord[]>(STORES.INTRUDERS, 'readonly', (s) =>
      s.getAll()
    );
    return all.sort((a, b) => b.timestamp - a.timestamp);
  },

  async clearIntruderLogs(): Promise<void> {
    await runTx(STORES.INTRUDERS, 'readwrite', (s) => s.clear());
  },

  // ---- CLEAR SCOPE OR ENTIRE VAULT ----
  async clearScopeFiles(scope: VaultScope): Promise<void> {
    const [files, folders] = await Promise.all([
      this.getFileRecordsByScope(scope),
      this.getFolders(scope),
    ]);
    const db = await openVaultDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction([STORES.FILES, STORES.FOLDERS], 'readwrite');
      const fileStore = tx.objectStore(STORES.FILES);
      const folderStore = tx.objectStore(STORES.FOLDERS);
      files.forEach((f) => fileStore.delete(f.id));
      folders.forEach((f) => folderStore.delete(f.id));
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  },

  async clearEntireVault(): Promise<void> {
    const db = await openVaultDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(
        [STORES.META, STORES.KEYSTORE, STORES.FOLDERS, STORES.FILES, STORES.INTRUDERS],
        'readwrite'
      );
      tx.objectStore(STORES.META).clear();
      tx.objectStore(STORES.KEYSTORE).clear();
      tx.objectStore(STORES.FOLDERS).clear();
      tx.objectStore(STORES.FILES).clear();
      tx.objectStore(STORES.INTRUDERS).clear();
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
      tx.onabort = () => {
        db.close();
        reject(tx.error || new Error('Clear vault aborted'));
      };
    });
  },
};

export function inferVaultCategory(file: File): VaultCategory {
  const mime = (file.type || '').toLowerCase();
  const ext = file.name.split('.').pop()?.toLowerCase() || '';

  if (
    mime.startsWith('image/') ||
    ['jpg', 'jpeg', 'png', 'webp', 'gif', 'bmp', 'heic', 'heif'].includes(ext)
  ) {
    return 'photos';
  }
  if (
    mime.startsWith('video/') ||
    ['mp4', 'webm', 'mov', 'mkv', 'avi', 'm4v', '3gp'].includes(ext)
  ) {
    return 'videos';
  }
  if (
    mime === 'application/pdf' ||
    mime.startsWith('text/') ||
    mime.includes('word') ||
    mime.includes('document') ||
    mime.includes('spreadsheet') ||
    mime.includes('presentation') ||
    mime.includes('zip') ||
    ['pdf', 'doc', 'docx', 'txt', 'md', 'csv', 'rtf', 'xls', 'xlsx', 'ppt', 'pptx', 'zip'].includes(ext)
  ) {
    return 'documents';
  }
  return 'other';
}
