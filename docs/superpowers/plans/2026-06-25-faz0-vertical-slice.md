# Faz 0 — Dikey Dilim Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Tamamen lokal/offline çalışan, tarayıcıda canlı Python çalıştıran, otomatik kontrollü öğrenme platformunun çekirdeğini + Track 1-2 içeriğini uçtan uca kur.

**Architecture:** Astro Starlight statik sitesi (TR i18n, Pagefind offline arama); içerik MDX dosyaları. Tarayıcıda tek paylaşımlı **Pyodide Web Worker** hücreleri (`<PyCell>`) ve otomatik kontrollü alıştırmaları (`<Exercise>` + `Grader`) çalıştırır. Hatalar Türkçe'ye çevrilir (`errors-tr`), sonsuz döngü iki katmanlı timeout ile kesilir. İlerleme IndexedDB'de. PWA + self-host Pyodide ile ilk açılıştan sonra internet gerekmez. Gömülü JupyterLite serbest pratik sunar.

**Tech Stack:** Astro + Starlight, TypeScript (vanilla — ağır framework yok), CodeMirror 6, Pyodide 314.0.0 (Python 3.14.2), `@vite-pwa/astro` (Workbox), JupyterLite 0.7.6, vitest + Playwright (test), Node ≥20, npm.

## Global Constraints

Her task'ın gereksinimleri bu bölümü kapsar. Değerler spec'ten (`docs/superpowers/specs/2026-06-25-python-ogretici-design.md`) birebir alınmıştır.

- **Sürümler PINLI + self-host (CDN yok):** Pyodide **314.0.0**, JupyterLite **0.7.6** + uyumlu `jupyterlite-pyodide-kernel`. `package.json`'da exact sürüm (caret yok).
- **Tamamen yerel/offline:** Pyodide çekirdeği + gerekli wheel'ler `public/assets/pyodide/` içinde bundle. İlk açılıştan sonra ağ çağrısı yok. 410 MB full dist **asla** bundle edilmez.
- **COOP/COEP zorunlu:** `serve.mjs` ve PWA, `Cross-Origin-Opener-Policy: same-origin` + `Cross-Origin-Embedder-Policy: require-corp` header'ları verir (SharedArrayBuffer interrupt buffer için). `file://` desteklenmez; öğrenci `serve.mjs` ile açar.
- **Worker zorunlu:** Pyodide ana thread'de ASLA çalışmaz; her zaman module-type Web Worker'da.
- **Pedagoji (içerik task'ları):** Sade Türkçe, "çocuğa anlatır gibi"; teknik terim ilk geçtiğinde parantez içi açıklama; proje/örnek odaklı. Ders iskeleti: Hedef → Sezgi/Benzetme → Kavram → Canlı örnek → Adım adım → Sık hatalar → Alıştırma → Özet.
- **sklearn vb.** (sonraki fazlar) `n_jobs=1` — Faz 0'da geçerli değil ama runtime paket yükleme API'si bunu desteklemeli.
- **Workbox tuzağı:** `maximumFileSizeToCacheInBytes` ≥ 30-50 MiB; `globPatterns` `{wasm,whl,zip,data}` içermeli (varsayılan 2 MiB wasm'ı dışlar).
- **matplotlib köprüsü:** worker'da `matplotlib.use('Agg')` → `savefig(BytesIO,'png')` → base64; canvas/webagg yok.
- **TDD:** Saf mantık (errors-tr, grader, ProgressStore) vitest ile test-first; entegre hücre/grade akışı Playwright e2e ile.
- **Sık commit:** Her task sonunda commit.

---

## Dosya Yapısı (bu plan oluşturur/değiştirir)

```
python-ogretici/
  package.json                       # T1 — exact pinned deps
  astro.config.mjs                   # T1 (i18n,pagefind) + T10 (pwa) + T2 (vite headers)
  tsconfig.json                      # T1
  vitest.config.ts                   # T3
  playwright.config.ts               # T7
  serve.mjs                          # T2 — COOP/COEP statik sunucu
  scripts/
    fetch-pyodide.mjs                # T2 — pyodide dist'i public'e kopyala
    build-jupyterlite.mjs            # T11 — jupyterlite build sarmalayıcı
  public/assets/pyodide/             # T2 — self-host (gitignore'da; fetch ile gelir)
  public/jupyterlite/                # T11 — build çıktısı
  src/
    runtime/
      types.ts                       # T3 — paylaşılan tipler (sözleşme)
      errors-tr.ts                   # T4 — traceback → Türkçe
      py-worker.ts                   # T5 — Pyodide worker (run, stdout, interrupt, mpl)
      py-runtime.ts                  # T6 — ana-thread istemci (timeout, terminate fallback)
      grader.ts                      # T7 — izole namespace grading
    components/
      PyCell.astro                   # T8 — çalıştırılabilir hücre (sunucu render)
      py-cell.client.ts              # T8 — CodeMirror mount + Run + çıktı
      Exercise.astro                 # T9 — alıştırma kabuğu
      exercise.client.ts             # T9 — grader UI (kontrol/ipucu/çözüm)
      Callout.astro                  # T9 — benzetme/uyarı/ipucu kutusu
      JupyterLite.astro              # T11 — iframe gömme
    stores/
      progress.ts                    # T12 — IndexedDB ilerleme
    content/docs/tr/                  # T13-14 — MDX dersler (Track 1-2)
      01-baslangic/...
      02-temeller/...
    content.config.ts                # T1 — Starlight content collection
  tests/
    runtime/errors-tr.test.ts        # T4
    runtime/grader.test.ts           # T7
    stores/progress.test.ts          # T12
    e2e/cell-run.spec.ts             # T8
    e2e/exercise-grade.spec.ts       # T9
    e2e/offline-acceptance.spec.ts   # T15
```

---

## Arayüz Sözleşmeleri (tüm task'lar bunlara uyar)

Bu tipler `src/runtime/types.ts`'te (T3) tanımlanır; sonraki task'lar bunları tüketir.

```typescript
// Bir kod çalıştırmanın sonucu (worker → ana thread)
export interface RunResult {
  ok: boolean;              // hata yoksa true
  stdout: string;
  stderr: string;
  result: string | null;    // son ifadenin repr'ı (varsa)
  figures: string[];        // base64 PNG data-URL listesi (matplotlib)
  error: PyError | null;
  timedOut: boolean;        // timeout ile kesildiyse true
}

// Pyodide'den gelen ham hata
export interface PyError {
  type: string;             // "NameError", "SyntaxError", ...
  message: string;          // ham mesaj
  traceback: string;        // ham traceback metni
  lineno: number | null;    // öğrenci kodundaki satır (çıkarılabilirse)
}

// errors-tr çıktısı (öğrenciye gösterilen)
export interface HumanError {
  title: string;            // kısa Türkçe başlık
  explanation: string;      // sade Türkçe açıklama
  hint: string;             // ne yapmalı
  lineno: number | null;
}

// Bir alıştırmanın değerlendirme sonucu
export interface GradeResult {
  passed: boolean;
  message: string;          // Türkçe (başarı veya başarısızlık)
  hint: string | null;      // başarısızlıkta ipucu
}

// Bir alıştırmanın tanımı (MDX'ten <Exercise> ile gelir)
export interface ExerciseDef {
  id: string;               // benzersiz (ör. "02-temeller/degiskenler/ex1")
  starterCode: string;      // editörde başlangıç
  setup?: string;           // öğrenci kodundan ÖNCE çalışan gizli kod
  tests: string;            // gizli test kodu (assert kullanır)
  hintOnFail?: string;      // testler patlarsa ek ipucu
  solution: string;         // "Çözümü göster"
  packages?: string[];      // gereken Pyodide paketleri
}

// Çalıştırma seçenekleri
export interface RunOptions {
  timeoutMs?: number;       // varsayılan 10000
  freshNamespace?: boolean; // true: izole namespace (grading); false: paylaşımlı (hücreler)
  packages?: string[];      // gerekirse önce yüklenecek paketler
}
```

**PyRuntime (ana-thread istemci, T6) — singleton:**
```typescript
class PyRuntime {
  static get(): PyRuntime;                          // tekil örnek
  ready(): Promise<void>;                            // Pyodide yüklenene kadar bekle
  loadPackages(names: string[]): Promise<void>;
  run(code: string, opts?: RunOptions): Promise<RunResult>;
  interrupt(): void;                                 // interrupt buffer'a yaz
}
```

**Grader (T7):**
```typescript
function grade(ex: ExerciseDef, studentCode: string, runtime?: PyRuntime): Promise<GradeResult>;
```

**errors-tr (T4):**
```typescript
function humanizeError(err: PyError): HumanError;
```

**ProgressStore (T12):**
```typescript
interface Progress { lessonId: string; completed: boolean; exercises: Record<string, boolean>; updatedAt: number; }
class ProgressStore {
  static get(): ProgressStore;
  markLessonComplete(lessonId: string): Promise<void>;
  markExercise(lessonId: string, exerciseId: string, passed: boolean): Promise<void>;
  getLesson(lessonId: string): Promise<Progress | null>;
  all(): Promise<Progress[]>;
}
```

---

> **NOT (plan yazımı devam ediyor):** Aşağıdaki task'lar (T1-T15) kesin snippet doğrulaması (workflow `wf_31787046-e25`: Starlight/PWA/Pyodide-worker/CodeMirror/JupyterLite) tamamlanınca tam kodlarıyla doldurulacak. Üstteki sözleşmeler kesindir.
