import { norm, getAll, getStatus, markVisited, toggleDone } from '../stores/lesson-progress';

const LESSON_RE = /^\/\d{2}-/; // ders yolları: /01-baslangic/...

function isLessonLink(a: HTMLAnchorElement): boolean {
  try {
    const u = new URL(a.href, location.origin);
    return u.origin === location.origin && LESSON_RE.test(u.pathname);
  } catch { return false; }
}
function currentId(): string { return norm(location.pathname); }
function sidebarLinks(): HTMLAnchorElement[] {
  return [...document.querySelectorAll<HTMLAnchorElement>('.sidebar-content a[href], #starlight__sidebar a[href]')].filter(isLessonLink);
}

function paintSidebar(): void {
  const all = getAll();
  for (const a of sidebarLinks()) {
    const st = all[norm(a.href)];
    if (st) a.dataset.pyogStatus = st; else delete a.dataset.pyogStatus;
  }
}
function updateProgress(): void {
  const total = new Set(sidebarLinks().map((a) => norm(a.href))).size;
  const done = Object.values(getAll()).filter((v) => v === 'done').length;
  const widget = document.querySelector<HTMLElement>('.pyog-progress');
  if (!widget || !total) return;
  const c = widget.querySelector<HTMLElement>('.pyog-progress-count');
  const f = widget.querySelector<HTMLElement>('.pyog-progress-fill');
  if (c) c.textContent = `${done}/${total}`;
  if (f) f.style.width = `${Math.round((done / total) * 100)}%`;
}
function injectProgressWidget(): void {
  const sc = document.querySelector('.sidebar-content');
  if (!sc || sc.querySelector('.pyog-progress')) return;
  const el = document.createElement('div');
  el.className = 'pyog-progress';
  el.innerHTML =
    '<div class="pyog-progress-top"><span class="pyog-progress-label">İLERLEMEN</span>' +
    '<span class="pyog-progress-count">0/0</span></div>' +
    '<div class="pyog-progress-track"><div class="pyog-progress-fill"></div></div>';
  sc.prepend(el);
}
function wireDoneButton(): void {
  const box = document.querySelector<HTMLElement>('.pyog-done');
  if (!box) return;
  const id = currentId();
  const btn = box.querySelector<HTMLButtonElement>('.pyog-done-btn');
  const txt = box.querySelector<HTMLElement>('.txt');
  const setState = (d: boolean) => {
    box.dataset.done = String(d);
    if (txt) txt.textContent = d ? 'Tamamlandı ✓' : 'Bu dersi tamamladım';
  };
  setState(getStatus(id) === 'done');
  if (btn && !btn.dataset.wired) {
    btn.dataset.wired = '1';
    btn.addEventListener('click', () => {
      const d = toggleDone(id);
      setState(d);
      paintSidebar();
      updateProgress();
    });
  }
}
function run(): void {
  if (LESSON_RE.test(location.pathname)) markVisited(currentId());
  injectProgressWidget();
  wireDoneButton();
  paintSidebar();
  updateProgress();
}
run();
document.addEventListener('astro:page-load', run);
