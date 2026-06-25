import { describe, it, expect, beforeEach } from 'vitest';
import 'fake-indexeddb/auto';
import { ProgressStore } from '../../src/stores/progress';

describe('ProgressStore', () => {
  let store: ProgressStore;
  beforeEach(async () => {
    (ProgressStore as any)._i = null;
    store = ProgressStore.get();
    const all = await store.all();
    for (const item of all) {
      await new Promise<void>((res, rej) => {
        const db = (window as any).indexedDB;
        const req = db.open('pyog', 1);
        req.onsuccess = () => {
          const tx = req.result.transaction('progress', 'readwrite');
          const del = tx.objectStore('progress').delete(item.lessonId);
          del.onsuccess = () => res();
          del.onerror = () => rej(del.error);
        };
      });
    }
  });
  it('ders tamamlama kaydeder ve okur', async () => {
    await store.markLessonComplete('01/giris');
    const p = await store.getLesson('01/giris');
    expect(p?.completed).toBe(true);
  });
  it('alıştırma sonucunu kaydeder', async () => {
    await store.markExercise('01/giris', 'ex1', true);
    const p = await store.getLesson('01/giris');
    expect(p?.exercises.ex1).toBe(true);
  });
  it('all() tüm ilerlemeyi döndürür', async () => {
    await store.markLessonComplete('a'); await store.markLessonComplete('b');
    expect((await store.all()).length).toBe(2);
  });
});
