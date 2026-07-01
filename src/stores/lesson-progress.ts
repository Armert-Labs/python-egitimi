// Ders ilerlemesi — tarayıcı localStorage'ında saklanır (DB/sunucu yok).
// visited: ziyaret edildi, done: kullanıcı "tamamladım" işaretledi.
const KEY = 'pyog:lessons:v1';
type Status = 'visited' | 'done';
type State = Record<string, Status>;

function load(): State {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; }
}
function save(s: State) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* private mode / kota */ }
}

export function norm(path: string): string {
  try { path = new URL(path, location.origin).pathname; } catch { /* zaten path */ }
  return path.replace(/\/+$/, '') || '/';
}
export function getAll(): State { return load(); }
export function getStatus(id: string): Status | undefined { return load()[norm(id)]; }
export function markVisited(id: string): void {
  const s = load(); const k = norm(id);
  if (s[k] !== 'done') { s[k] = 'visited'; save(s); }
}
export function toggleDone(id: string): boolean {
  const s = load(); const k = norm(id);
  const done = s[k] === 'done';
  s[k] = done ? 'visited' : 'done';
  save(s);
  return !done;
}
export function countDone(): number {
  return Object.values(load()).filter((v) => v === 'done').length;
}
