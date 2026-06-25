import type { Progress } from '../runtime/types';

const DB = 'pyog', STORE = 'progress';

function open(): Promise<IDBDatabase> {
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE, { keyPath: 'lessonId' });
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
}
function tx<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest): Promise<T> {
  return open().then((db) => new Promise<T>((res, rej) => {
    const req = fn(db.transaction(STORE, mode).objectStore(STORE));
    req.onsuccess = () => res(req.result as T); req.onerror = () => rej(req.error);
  }));
}

export class ProgressStore {
  private static _i: ProgressStore | null = null;
  static get(): ProgressStore { return (this._i ??= new ProgressStore()); }

  async getLesson(lessonId: string): Promise<Progress | null> {
    return (await tx<Progress | undefined>('readonly', (s) => s.get(lessonId))) ?? null;
  }
  private async upsert(lessonId: string, patch: (p: Progress) => void): Promise<void> {
    const cur = (await this.getLesson(lessonId)) ?? { lessonId, completed: false, exercises: {}, updatedAt: 0 };
    patch(cur); cur.updatedAt = Date.now();
    await tx('readwrite', (s) => s.put(cur));
  }
  markLessonComplete(lessonId: string): Promise<void> { return this.upsert(lessonId, (p) => { p.completed = true; }); }
  markExercise(lessonId: string, exerciseId: string, passed: boolean): Promise<void> {
    return this.upsert(lessonId, (p) => { p.exercises[exerciseId] = passed; });
  }
  all(): Promise<Progress[]> { return tx<Progress[]>('readonly', (s) => s.getAll()); }
}
