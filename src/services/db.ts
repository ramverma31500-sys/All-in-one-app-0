import { ActivityItem, NoteRecord, SongMetadata, SongRecord } from '../types/app';

const DB_NAME = 'all_in_one_app_db';
const DB_VERSION = 1;

const STORES = {
  SONGS: 'songs',
  NOTES: 'notes',
  ACTIVITIES: 'activities',
} as const;

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORES.SONGS)) {
        const songStore = db.createObjectStore(STORES.SONGS, { keyPath: 'id' });
        songStore.createIndex('addedAt', 'addedAt', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.NOTES)) {
        const noteStore = db.createObjectStore(STORES.NOTES, { keyPath: 'id' });
        noteStore.createIndex('updatedAt', 'updatedAt', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.ACTIVITIES)) {
        const actStore = db.createObjectStore(STORES.ACTIVITIES, { keyPath: 'id' });
        actStore.createIndex('timestamp', 'timestamp', { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Failed to open IndexedDB'));
  });
}

function runTx<T>(
  storeName: string,
  mode: IDBTransactionMode,
  executor: (store: IDBObjectStore) => IDBRequest<T>
): Promise<T> {
  return openDB().then(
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
          reject(err instanceof Error ? err : new Error('IndexedDB request failed'));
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
        tx.onabort = () => fail(tx.error || new Error('IndexedDB transaction aborted'));
      })
  );
}

export const dbService = {
  // ---- SONGS ----
  async getAllSongsMetadata(): Promise<SongMetadata[]> {
    const records = await runTx<SongRecord[]>(STORES.SONGS, 'readonly', (s) => s.getAll());
    return records
      .map(({ blob: _blob, ...meta }) => meta)
      .sort((a, b) => b.addedAt - a.addedAt);
  },

  async getSongById(id: string): Promise<SongRecord | undefined> {
    return runTx<SongRecord | undefined>(STORES.SONGS, 'readonly', (s) => s.get(id));
  },

  async saveSong(song: SongRecord): Promise<void> {
    await runTx(STORES.SONGS, 'readwrite', (s) => s.put(song));
  },

  async updateSongMetadata(id: string, patch: Partial<SongMetadata>): Promise<void> {
    const existing = await this.getSongById(id);
    if (!existing) return;
    await this.saveSong({ ...existing, ...patch });
  },

  async deleteSong(id: string): Promise<void> {
    await runTx(STORES.SONGS, 'readwrite', (s) => s.delete(id));
  },

  // ---- NOTES ----
  async getAllNotes(): Promise<NoteRecord[]> {
    const notes = await runTx<NoteRecord[]>(STORES.NOTES, 'readonly', (s) => s.getAll());
    return notes.sort((a, b) => b.updatedAt - a.updatedAt);
  },

  async saveNote(note: NoteRecord): Promise<void> {
    await runTx(STORES.NOTES, 'readwrite', (s) => s.put(note));
  },

  async deleteNote(id: string): Promise<void> {
    await runTx(STORES.NOTES, 'readwrite', (s) => s.delete(id));
  },

  // ---- ACTIVITIES ----
  async getActivities(): Promise<ActivityItem[]> {
    const items = await runTx<ActivityItem[]>(STORES.ACTIVITIES, 'readonly', (s) => s.getAll());
    return items.sort((a, b) => b.timestamp - a.timestamp).slice(0, 25);
  },

  async logActivity(item: Omit<ActivityItem, 'id' | 'timestamp'>): Promise<void> {
    const record: ActivityItem = {
      ...item,
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      timestamp: Date.now(),
    };
    await runTx(STORES.ACTIVITIES, 'readwrite', (s) => s.put(record));

    // Trim older activities beyond 30
    const all = await runTx<ActivityItem[]>(STORES.ACTIVITIES, 'readonly', (s) => s.getAll());
    if (all.length > 30) {
      const sorted = all.sort((a, b) => b.timestamp - a.timestamp);
      const stale = sorted.slice(30);
      const db = await openDB();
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
        const tx = db.transaction(STORES.ACTIVITIES, 'readwrite');
        const store = tx.objectStore(STORES.ACTIVITIES);
        stale.forEach((entry) => store.delete(entry.id));
        tx.oncomplete = finish;
        tx.onerror = finish;
        tx.onabort = finish;
      });
    }
  },

  // ---- STORAGE STATS & CLEAR ----
  async getStorageStats(): Promise<{
    usedBytes: number;
    quotaBytes: number;
    songsBytes: number;
    notesCount: number;
    songsCount: number;
  }> {
    const [songs, notes] = await Promise.all([this.getAllSongsMetadata(), this.getAllNotes()]);
    const songsBytes = songs.reduce((acc, s) => acc + (s.size || 0), 0);

    let usedBytes = songsBytes + JSON.stringify(notes).length;
    let quotaBytes = 0;

    if (typeof navigator !== 'undefined' && navigator.storage && navigator.storage.estimate) {
      try {
        const est = await navigator.storage.estimate();
        if (typeof est.usage === 'number') usedBytes = est.usage;
        if (typeof est.quota === 'number') quotaBytes = est.quota;
      } catch {
        // Fallback to calculated bytes
      }
    }

    return {
      usedBytes,
      quotaBytes,
      songsBytes,
      notesCount: notes.length,
      songsCount: songs.length,
    };
  },

  async clearAllData(): Promise<void> {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction([STORES.SONGS, STORES.NOTES, STORES.ACTIVITIES], 'readwrite');
      tx.objectStore(STORES.SONGS).clear();
      tx.objectStore(STORES.NOTES).clear();
      tx.objectStore(STORES.ACTIVITIES).clear();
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
        reject(tx.error || new Error('Clear database aborted'));
      };
    });
  },
};
