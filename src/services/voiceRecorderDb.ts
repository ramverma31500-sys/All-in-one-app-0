import { VoiceRecordingRecord } from '../types/app';

const VOICE_DB_NAME = 'aio_voice_recorder_db';
const VOICE_DB_VERSION = 1;
const STORE_RECORDINGS = 'recordings';

function openVoiceDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(VOICE_DB_NAME, VOICE_DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_RECORDINGS)) {
        const store = db.createObjectStore(STORE_RECORDINGS, { keyPath: 'id' });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error || new Error('Failed to open Voice Recorder database'));
  });
}

function runTx<T>(
  mode: IDBTransactionMode,
  executor: (store: IDBObjectStore) => IDBRequest<T>
): Promise<T> {
  return openVoiceDB().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        let settled = false;
        let resultValue: T;
        let hasResult = false;
        const tx = db.transaction(STORE_RECORDINGS, mode);
        const store = tx.objectStore(STORE_RECORDINGS);
        const req = executor(store);

        const fail = (err: unknown) => {
          if (settled) return;
          settled = true;
          try {
            db.close();
          } catch {
            // ignore
          }
          reject(err instanceof Error ? err : new Error('Voice Recorder IndexedDB error'));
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
        tx.onabort = () => fail(tx.error || new Error('Voice Recorder transaction aborted'));
      })
  );
}

export const voiceRecorderDbService = {
  async getAllRecordings(): Promise<VoiceRecordingRecord[]> {
    const all = await runTx<VoiceRecordingRecord[]>('readonly', (s) => s.getAll());
    return (all || []).sort((a, b) => b.createdAt - a.createdAt);
  },

  async saveRecording(record: VoiceRecordingRecord): Promise<void> {
    await runTx('readwrite', (s) => s.put(record));
  },

  async updateRecording(
    id: string,
    patch: Partial<
      Pick<
        VoiceRecordingRecord,
        'title' | 'updatedAt' | 'cleanedBlob' | 'activeVersion' | 'waveformPeaks' | 'duration'
      >
    >
  ): Promise<VoiceRecordingRecord | undefined> {
    const existing = await runTx<VoiceRecordingRecord | undefined>('readonly', (s) => s.get(id));
    if (!existing) return undefined;
    const next: VoiceRecordingRecord = {
      ...existing,
      ...patch,
      updatedAt: patch.updatedAt ?? Date.now(),
    };
    await runTx('readwrite', (s) => s.put(next));
    return next;
  },

  async deleteRecording(id: string): Promise<void> {
    await runTx('readwrite', (s) => s.delete(id));
  },

  async clearAllRecordings(): Promise<void> {
    await runTx('readwrite', (s) => s.clear());
  },
};
