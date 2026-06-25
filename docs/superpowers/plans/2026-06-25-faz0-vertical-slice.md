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
  tests?: string;           // gizli test kodu (assert kullanır) — opsiyonel
  expectStdout?: string;    // beklenen stdout içeriği (print tabanlı alıştırmalar)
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

> **⚠️ Sürüm çatışması (T1 & T10'da çözülür):** Starlight 0.41.x → Astro **7**; `@vite-pwa/astro` 1.2.0 → Astro **4/5**. İkisi aynı anda kurulamayabilir. **Çözüm önceliği:** T1'de `npm create astro@latest -- --template starlight` ile gelen sürümleri kabul et; T10'da `@vite-pwa/astro` Astro 7 destekliyorsa onu kullan, **desteklemiyorsa** PWA'yı doğrudan `vite-plugin-pwa` (Astro'nun `vite.plugins`'i üzerinden) ile kur — bu Astro sürümünden bağımsız çalışır. T1, T10'a kadar tüm task'lar PWA olmadan yeşil olur (PWA bağımsız bir katman).

---

## Task 1: Astro Starlight scaffold + Türkçe i18n + içerik koleksiyonu

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/content.config.ts`
- Create: `src/content/docs/index.mdx` (TR ana sayfa)

**Interfaces:**
- Produces: Çalışan Starlight sitesi, TR kök dil (prefix'siz), Pagefind arama. Sonraki task'lar `src/content/docs/` altına MDX ekler.

- [ ] **Step 1: Projeyi oluştur**

Run:
```bash
cd /Users/armert/Desktop/PythonOgretici
npm create astro@latest -- --template starlight --no-install --no-git --typescript strict --yes .
```
Expected: `package.json`, `astro.config.mjs`, `src/` oluşur. (Mevcut `docs/`, `zero.md`, `.git` korunur.)

- [ ] **Step 2: Bağımlılıkları kur**

Run: `npm install`
Expected: `node_modules/` oluşur, hata yok.

- [ ] **Step 3: `astro.config.mjs`'i TR kök dil için yaz**

```js
// astro.config.mjs
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  output: 'static',
  integrations: [
    starlight({
      title: 'Python Öğretici',
      defaultLocale: 'root',
      locales: {
        root: { label: 'Türkçe', lang: 'tr' },
      },
      pagefind: true,
      // T10'da PWA, T2'de COOP/COEP vite header'ları eklenecek
    }),
  ],
  vite: {
    // KRİTİK (T8'de bulundu): Pyodide ESM worker; Vite varsayılan IIFE worker formatı
    // Pyodide'yi kırar. Module worker zorunlu.
    worker: { format: 'es' },
    server: {
      headers: {
        'Cross-Origin-Opener-Policy': 'same-origin',
        'Cross-Origin-Embedder-Policy': 'require-corp',
      },
    },
    preview: {
      headers: {
        'Cross-Origin-Opener-Policy': 'same-origin',
        'Cross-Origin-Embedder-Policy': 'require-corp',
      },
    },
  },
});
```

- [ ] **Step 4: TR ana sayfa**

`src/content/docs/index.mdx`:
```mdx
---
title: Python Öğretici
description: Sıfırdan ileri seviyeye, tarayıcıda çalışan Türkçe Python eğitimi
template: splash
hero:
  tagline: Hiç bilmeyenler için, çocuğa anlatır gibi. Tamamen tarayıcında, internetsiz.
  actions:
    - text: Başla
      link: /01-baslangic/python-nedir/
      icon: right-arrow
---

Hoş geldin! Burada Python'u **sıfırdan** öğreneceksin — kod yazıp **anında çalıştırarak**.
```

- [ ] **Step 5: Build ile doğrula**

Run: `npm run build`
Expected: `dist/` oluşur, "Complete!" çıktısı, hata yok. (Pagefind index'i build'de üretilir.)

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat(t1): Astro Starlight scaffold + TR i18n"
```

---

## Task 2: Pyodide self-host + COOP/COEP yerel sunucu

**Files:**
- Create: `scripts/fetch-pyodide.mjs`, `serve.mjs`
- Modify: `package.json` (scripts + pyodide dep), `.gitignore` (public/assets/pyodide)

**Interfaces:**
- Produces: `public/assets/pyodide/` (pyodide.mjs, pyodide.asm.wasm, pyodide.asm.js, python_stdlib.zip, pyodide-lock.json + numpy/matplotlib wheel'leri). `serve.mjs` COOP/COEP header'lı statik sunucu (port 4321).

- [ ] **Step 1: Pyodide'i bağımlılık olarak ekle (pinli)**

Run: `npm install pyodide@314.0.0` (npm'deki güncel kararlı; Python 3.14)
> **Not (uygulamada doğrulandı):** npm `pyodide` paketi sürümlemesi CalVer'dir (`314.0.0`) ve numpy/matplotlib gibi wheel'leri **paketin içinde getirmez** — bunlar `cp314` wheel'leri olup full dağıtımdan/CDN'den alınır. Bu yüzden `fetch-pyodide.mjs` çekirdek dosyaları `node_modules`'tan kopyalar, **gerekli wheel'leri ise build anında full dist URL'sinden (`cdn.jsdelivr.net/pyodide/v314.0.0/full`) indirip `public/assets/pyodide/`'e bundle'lar.** "CDN YOK" kısıtı **runtime** içindir (uygulama her şeyi `/assets/pyodide/`'den yerelden yükler); build anında wheel indirme normaldir ve internet ister. Sürümü `package.json`'da exact pinle.

- [ ] **Step 2: `scripts/fetch-pyodide.mjs` — dist'i public'e kopyala**

```js
// scripts/fetch-pyodide.mjs — pyodide dağıtımını public/assets/pyodide'e kopyalar
import { cp, mkdir, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, '..', 'node_modules', 'pyodide');
const dst = join(root, '..', 'public', 'assets', 'pyodide');

// Worker'ın ihtiyaç duyduğu çekirdek dosyalar + wheel'ler
// NOT: pyodide.mjs, pyodide.asm.MJS'i referans eder (.js DEĞİL) — adını koru.
const core = [
  'pyodide.mjs', 'pyodide.asm.mjs', 'pyodide.asm.wasm',
  'python_stdlib.zip', 'pyodide-lock.json',
];

await mkdir(dst, { recursive: true });
for (const f of core) await cp(join(src, f), join(dst, f));

// Faz 0 paketleri: numpy + matplotlib + bağımlılıkları (.whl)
const wheels = (await readdir(src)).filter((f) => f.endsWith('.whl') &&
  /(numpy|matplotlib|contourpy|cycler|fonttools|kiwisolver|packaging|pillow|pyparsing|python_dateutil|pytz|six)/.test(f));
for (const w of wheels) await cp(join(src, w), join(dst, w));

console.log(`Kopyalandı: ${core.length} çekirdek + ${wheels.length} wheel → ${dst}`);
```

- [ ] **Step 3: `serve.mjs` — COOP/COEP statik sunucu**

```js
// serve.mjs — dist/'i COOP/COEP header'larıyla servis eder (SharedArrayBuffer için)
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';

const ROOT = join(process.cwd(), 'dist');
const PORT = 4321;
const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json', '.wasm': 'application/wasm',
  '.whl': 'application/octet-stream', '.zip': 'application/zip',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2',
  '.data': 'application/octet-stream', '.map': 'application/json',
};

createServer(async (req, res) => {
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('Cross-Origin-Embedder-Policy', 'require-corp');
  try {
    let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (path.endsWith('/')) path += 'index.html';
    let file = join(ROOT, path);
    try { if ((await stat(file)).isDirectory()) file = join(file, 'index.html'); }
    catch { file = join(ROOT, path + '.html'); } // Starlight çıktı düzeni
    const body = await readFile(file);
    res.setHeader('Content-Type', MIME[extname(file)] ?? 'application/octet-stream');
    res.end(body);
  } catch {
    res.statusCode = 404;
    try { res.end(await readFile(join(ROOT, '404.html'))); } catch { res.end('404'); }
  }
}).listen(PORT, () => console.log(`http://localhost:${PORT} (COOP/COEP açık)`));
```

- [ ] **Step 4: `package.json` script'leri + `.gitignore`**

`package.json` `"scripts"` içine ekle:
```json
"postinstall": "node scripts/fetch-pyodide.mjs",
"serve": "node serve.mjs",
"start": "npm run build && npm run serve"
```
`.gitignore`'a ekle: `public/assets/pyodide/` (büyük; `postinstall`/`fetch-pyodide` üretir).

- [ ] **Step 5: Çalıştır ve doğrula**

Run: `node scripts/fetch-pyodide.mjs && ls public/assets/pyodide/`
Expected: `pyodide.mjs`, `pyodide.asm.wasm`, `python_stdlib.zip`, `pyodide-lock.json` + numpy/matplotlib `.whl` dosyaları listelenir.

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat(t2): Pyodide self-host + COOP/COEP serve.mjs"
```

---

## Task 3: Paylaşılan tipler + vitest kurulumu

**Files:**
- Create: `src/runtime/types.ts` (yukarıdaki "Arayüz Sözleşmeleri" bloğundan birebir), `vitest.config.ts`
- Modify: `package.json` (vitest dep + test script)

**Interfaces:**
- Produces: `RunResult, PyError, HumanError, GradeResult, ExerciseDef, RunOptions` tipleri (T4-T15 tüketir).

- [ ] **Step 1: vitest kur**

Run: `npm install -D vitest happy-dom fake-indexeddb`

- [ ] **Step 2: `src/runtime/types.ts`** — planın "Arayüz Sözleşmeleri" bölümündeki tüm `interface` tanımlarını bu dosyaya birebir kopyala.

- [ ] **Step 3: `vitest.config.ts`**

```ts
import { defineConfig } from 'vitest/config';
export default defineConfig({
  test: { environment: 'happy-dom', include: ['tests/**/*.test.ts'] },
});
```

- [ ] **Step 4: test script + doğrula**

`package.json` scripts: `"test": "vitest run"`, `"test:e2e": "playwright test"`.
Run: `npx vitest run` → Expected: "No test files found" (henüz test yok) — hata değil.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat(t3): paylaşılan tipler + vitest kurulumu"
```

---

## Task 4: `errors-tr` — traceback → Türkçe (TDD)

**Files:**
- Create: `src/runtime/errors-tr.ts`, `tests/runtime/errors-tr.test.ts`

**Interfaces:**
- Consumes: `PyError`, `HumanError` (types.ts)
- Produces: `humanizeError(err: PyError): HumanError`

- [ ] **Step 1: Failing test yaz**

`tests/runtime/errors-tr.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { humanizeError } from '../../src/runtime/errors-tr';

describe('humanizeError', () => {
  it('NameError → tanımsız değişken ipucu (TR)', () => {
    const h = humanizeError({ type: 'NameError', message: "name 'x' is not defined", traceback: '', lineno: 3 });
    expect(h.title).toContain('Tanımsız');
    expect(h.explanation).toContain("'x'");
    expect(h.hint.length).toBeGreaterThan(0);
    expect(h.lineno).toBe(3);
  });
  it('SyntaxError → sözdizimi ipucu', () => {
    const h = humanizeError({ type: 'SyntaxError', message: 'invalid syntax', traceback: '', lineno: 1 });
    expect(h.title).toContain('Sözdizimi');
  });
  it('bilinmeyen tür → genel ama Türkçe mesaj', () => {
    const h = humanizeError({ type: 'ZeroDivisionError', message: 'division by zero', traceback: '', lineno: 2 });
    expect(h.title.length).toBeGreaterThan(0);
    expect(h.explanation).not.toBe('');
  });
});
```

- [ ] **Step 2: Test'in başarısız olduğunu gör**

Run: `npx vitest run tests/runtime/errors-tr.test.ts`
Expected: FAIL — "humanizeError is not a function / cannot find module".

- [ ] **Step 3: `src/runtime/errors-tr.ts` yaz**

```ts
import type { PyError, HumanError } from './types';

interface Rule { title: string; explain: (m: string) => string; hint: string; }

const RULES: Record<string, Rule> = {
  NameError: {
    title: 'Tanımsız isim (henüz var olmayan bir değişken/fonksiyon)',
    explain: (m) => {
      const name = /name '(.+?)'/.exec(m)?.[1];
      return name ? `'${name}' adında bir şey kullandın ama önce tanımlamadın.` : 'Tanımlamadığın bir isim kullandın.';
    },
    hint: 'Bu ismi kullanmadan önce ona bir değer atadığından (ör. `x = 5`) veya doğru yazdığından emin ol.',
  },
  SyntaxError: {
    title: 'Sözdizimi hatası (Python cümleni anlayamadı)',
    explain: () => 'Kodun yazım kuralına uymuyor — eksik `:`, kapanmayan parantez veya yanlış girinti olabilir.',
    hint: 'Satırın sonundaki `:` işaretini, parantezlerin kapandığını ve girintileri kontrol et.',
  },
  IndentationError: {
    title: 'Girinti hatası (boşluklar tutmuyor)',
    explain: () => 'Python blokları girinti (boşluk) ile belirler; girintilerin tutarlı değil.',
    hint: 'Aynı blok içindeki satırların aynı sayıda boşlukla (genelde 4) başladığından emin ol.',
  },
  TypeError: {
    title: 'Tip hatası (uyumsuz türler)',
    explain: (m) => `Birbirine uymayan türleri bir arada kullandın. (${m})`,
    hint: 'Örneğin metin ile sayıyı toplayamazsın; `int()` / `str()` ile dönüştürmen gerekebilir.',
  },
  ZeroDivisionError: {
    title: 'Sıfıra bölme',
    explain: () => 'Bir sayıyı sıfıra böldün — bu matematikte tanımsız.',
    hint: 'Bölenin sıfır olmadığından emin ol (ör. `if b != 0:`).',
  },
  IndexError: {
    title: 'Liste sınırı aşıldı',
    explain: () => 'Listede olmayan bir sıradaki elemana ulaşmaya çalıştın.',
    hint: 'Liste 0’dan başlar; son eleman `len(liste)-1` sırasındadır.',
  },
  KeyError: {
    title: 'Sözlükte olmayan anahtar',
    explain: (m) => `Sözlükte ${m} anahtarı yok.`,
    hint: 'Anahtarın var olduğundan emin ol veya `.get(anahtar)` kullan.',
  },
};

export function humanizeError(err: PyError): HumanError {
  const rule = RULES[err.type];
  if (rule) {
    return { title: rule.title, explanation: rule.explain(err.message), hint: rule.hint, lineno: err.lineno };
  }
  return {
    title: `Hata: ${err.type}`,
    explanation: `Kodun çalışırken bir sorun oluştu: ${err.message}`,
    hint: 'Hata mesajını oku; genelde sorunun ne olduğunu söyler. Satırı kontrol et.',
    lineno: err.lineno,
  };
}
```

- [ ] **Step 4: Test geçti mi**

Run: `npx vitest run tests/runtime/errors-tr.test.ts`
Expected: PASS (3 test).

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat(t4): errors-tr Türkçe hata çevirici (TDD)"
```

---

## Task 5: `py-worker.ts` — Pyodide Web Worker

**Files:**
- Create: `src/runtime/py-worker.ts`

**Interfaces:**
- Consumes: self-host `public/assets/pyodide/pyodide.mjs` (T2)
- Produces: Worker protokolü — gelen `{cmd:'init', interruptBuffer}` / `{cmd:'run', id, code, fresh, packages?}`; giden `{type:'ready'}` / `{type:'stream', stream:'stdout'|'stderr', data}` / `{type:'result', id, result: RunResult}`. T6 bu protokolü sarar.

- [ ] **Step 1: Worker'ı yaz**

```ts
// src/runtime/py-worker.ts — module-type Web Worker. Pyodide yaşam döngüsü + izole çalıştırma.
// NOT: loadPyodide DİNAMİK import edilir (@vite-ignore) — Vite public asset'i build'de çözmeye
// çalışmasın diye. Statik import build'i kırar.
import type { RunResult } from './types';

let pyodide: any = null;
let interruptBuffer: Int32Array | null = null;
let sharedNs: any = null;           // hücreler arası paylaşımlı namespace
let outBuf: string[] = [];
let errBuf: string[] = [];

// Python yardımcısı: izole exec + son-ifade repr + exception yakalama + figür yakalama
const PY_HELPER = `
import ast, io, base64, traceback as _tb
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as _plt

def _pyog_figs():
    out=[]
    for n in _plt.get_fignums():
        f=_plt.figure(n); b=io.BytesIO()
        f.savefig(b, format='png', dpi=110, bbox_inches='tight'); b.seek(0)
        out.append(base64.b64encode(b.read()).decode('ascii'))
    _plt.close('all'); return out

def _pyog_run(code, ns):
    result=None; err=None
    try:
        tree=ast.parse(code, '<ogrenci>', 'exec'); last=None
        if tree.body and isinstance(tree.body[-1], ast.Expr):
            last=tree.body.pop()
        exec(compile(tree, '<ogrenci>', 'exec'), ns)
        if last is not None:
            v=eval(compile(ast.Expression(last.value), '<ogrenci>', 'eval'), ns)
            if v is not None: result=repr(v)
    except BaseException as e:
        tbe=_tb.TracebackException.from_exception(e); line=None
        for fr in tbe.stack:
            if fr.filename=='<ogrenci>': line=fr.lineno
        err={'type': type(e).__name__, 'message': str(e), 'traceback': ''.join(tbe.format()), 'lineno': line}
    return {'result': result, 'error': err, 'figures': _pyog_figs()}
`;

const ready = (async () => {
  const { loadPyodide } = await import(/* @vite-ignore */ '/assets/pyodide/pyodide.mjs');
  pyodide = await loadPyodide({ indexURL: '/assets/pyodide/' });
  pyodide.setStdout({ batched: (s: string) => outBuf.push(s) });
  pyodide.setStderr({ batched: (s: string) => errBuf.push(s) });
  await pyodide.loadPackage(['numpy', 'matplotlib']);
  await pyodide.runPythonAsync(PY_HELPER);
  sharedNs = pyodide.globals.get('dict')();
})();

self.onmessage = async (e: MessageEvent) => {
  const m = e.data;
  if (m.cmd === 'init') {
    await ready;
    interruptBuffer = new Int32Array(m.interruptBuffer);
    pyodide.setInterruptBuffer(interruptBuffer);
    (self as any).postMessage({ type: 'ready' });
    return;
  }
  if (m.cmd === 'run') {
    await ready;
    if (interruptBuffer) interruptBuffer[0] = 0;
    if (m.packages?.length) await pyodide.loadPackage(m.packages);
    outBuf = []; errBuf = [];
    // izolasyon: fresh ise yeni dict, değilse paylaşımlı namespace
    const ns = m.fresh ? pyodide.globals.get('dict')() : sharedNs;
    const runFn = pyodide.globals.get('_pyog_run');
    let result: RunResult;
    try {
      const proxy = runFn(m.code, ns);
      const r = proxy.toJs({ dict_converter: Object.fromEntries });
      proxy.destroy();
      result = {
        ok: !r.error, stdout: outBuf.join(''), stderr: errBuf.join(''),
        result: r.result ?? null, figures: r.figures ?? [], error: r.error ?? null, timedOut: false,
      };
    } catch (err: any) {
      // KeyboardInterrupt (timeout interrupt) dahil
      const msg = String(err?.message ?? err);
      result = { ok: false, stdout: outBuf.join(''), stderr: errBuf.join(''), result: null, figures: [],
        error: { type: 'KeyboardInterrupt', message: msg, traceback: msg, lineno: null },
        timedOut: /KeyboardInterrupt/.test(msg) };
    } finally {
      runFn.destroy();
      if (m.fresh) ns.destroy();
    }
    (self as any).postMessage({ type: 'result', id: m.id, result });
  }
};
```

- [ ] **Step 2: Build kontrolü**

Run: `npx astro build` (worker `?worker` importu T6'da bağlanınca tam test edilir; burada TS derlenebilir olmalı).
Expected: TS hata yok. (Worker'ın gerçek çalışması T6 + T8 e2e'de doğrulanır.)

- [ ] **Step 3: Commit**

```bash
git add -A && git commit -m "feat(t5): Pyodide web worker (izole exec, stdout, interrupt, mpl)"
```

---

## Task 6: `py-runtime.ts` — ana-thread istemci (timeout + terminate fallback)

**Files:**
- Create: `src/runtime/py-runtime.ts`

**Interfaces:**
- Consumes: `py-worker.ts` protokolü, `RunResult`, `RunOptions`
- Produces: `PyRuntime` singleton (`get`, `ready`, `loadPackages`, `run`, `interrupt`) — T7, T8, T9 tüketir.

- [ ] **Step 1: İstemciyi yaz**

```ts
// src/runtime/py-runtime.ts — Worker'ı saran tekil istemci. İki katmanlı timeout.
import PyWorker from './py-worker?worker';
import type { RunResult, RunOptions } from './types';

export class PyRuntime {
  private static _i: PyRuntime | null = null;
  private worker: Worker;
  private interruptBuf: Int32Array | null = null;
  private readyPromise: Promise<void>;
  private pending: Map<number, (r: RunResult) => void> = new Map();
  private nextId = 1;

  static get(): PyRuntime { return (this._i ??= new PyRuntime()); }

  private constructor() { this.worker = this.spawn(); this.readyPromise = this.init(); }

  private spawn(): Worker {
    const w = new PyWorker();
    w.onmessage = (e: MessageEvent) => {
      const m = e.data;
      if (m.type === 'result') this.pending.get(m.id)?.(m.result), this.pending.delete(m.id);
    };
    return w;
  }

  private init(): Promise<void> {
    return new Promise((resolve) => {
      const onReady = (e: MessageEvent) => {
        if (e.data?.type === 'ready') { this.worker.removeEventListener('message', onReady); resolve(); }
      };
      this.worker.addEventListener('message', onReady);
      // crossOriginIsolated yoksa interrupt buffer kurulamaz → sadece terminate fallback
      if (self.crossOriginIsolated) {
        this.interruptBuf = new Int32Array(new SharedArrayBuffer(4));
        this.worker.postMessage({ cmd: 'init', interruptBuffer: this.interruptBuf.buffer });
      } else {
        this.worker.postMessage({ cmd: 'init', interruptBuffer: new ArrayBuffer(4) });
      }
    });
  }

  ready(): Promise<void> { return this.readyPromise; }

  async loadPackages(names: string[]): Promise<void> {
    await this.ready();
    await this.run('', { packages: names });
  }

  async run(code: string, opts: RunOptions = {}): Promise<RunResult> {
    await this.ready();
    const timeoutMs = opts.timeoutMs ?? 10000;
    const id = this.nextId++;
    const resultP = new Promise<RunResult>((resolve) => this.pending.set(id, resolve));
    this.worker.postMessage({ cmd: 'run', id, code, fresh: !!opts.freshNamespace, packages: opts.packages });

    const timeout = new Promise<RunResult>((resolve) => {
      setTimeout(async () => {
        if (!this.pending.has(id)) return;          // zaten bitti
        this.interrupt();                            // 1. katman: SIGINT
        await new Promise((r) => setTimeout(r, 1500)); // worker kendi kesebilir mi?
        if (this.pending.has(id)) {                  // 2. katman: terminate + re-init
          this.pending.delete(id);
          this.worker.terminate();
          this.worker = this.spawn();
          this.readyPromise = this.init();
          resolve({ ok: false, stdout: '', stderr: '', result: null, figures: [],
            error: { type: 'Timeout', message: 'Kodun çok uzun sürdü, durdurdum.', traceback: '', lineno: null },
            timedOut: true });
        }
      }, timeoutMs);
    });
    return Promise.race([resultP, timeout]);
  }

  interrupt(): void { if (this.interruptBuf) this.interruptBuf[0] = 2; } // 2 = SIGINT
}
```

- [ ] **Step 2: Build kontrolü**

Run: `npx astro build`
Expected: TS/Vite hata yok (worker `?worker` importu Vite tarafından bundle'lanır).

- [ ] **Step 3: Commit**

```bash
git add -A && git commit -m "feat(t6): PyRuntime istemcisi + iki katmanlı timeout"
```

---

## Task 7: `grader.ts` — izole namespace değerlendirme (TDD)

**Files:**
- Create: `src/runtime/grader.ts`, `tests/runtime/grader.test.ts`

**Interfaces:**
- Consumes: `ExerciseDef`, `GradeResult`, `RunResult`, `PyRuntime`
- Produces: `grade(ex, studentCode, runtime?): Promise<GradeResult>`

- [ ] **Step 1: Failing test (sahte runtime ile, Pyodide'siz)**

`tests/runtime/grader.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { grade } from '../../src/runtime/grader';
import type { RunResult, RunOptions } from '../../src/runtime/types';

// Sahte runtime: verilen koda göre önceden belirlenmiş sonuç döndürür
function fakeRuntime(map: (code: string) => Partial<RunResult>) {
  return { run: async (code: string, _o?: RunOptions): Promise<RunResult> => ({
    ok: true, stdout: '', stderr: '', result: null, figures: [], error: null, timedOut: false, ...map(code),
  }) } as any;
}

const ex = { id: 'x', starterCode: '', tests: 'assert topla(2,3) == 5', solution: 'def topla(a,b): return a+b' };

describe('grade', () => {
  it('testler geçince passed=true', async () => {
    const rt = fakeRuntime(() => ({ ok: true }));
    const r = await grade(ex, 'def topla(a,b): return a+b', rt);
    expect(r.passed).toBe(true);
  });
  it('testler patlayınca passed=false + Türkçe ipucu', async () => {
    const rt = fakeRuntime((code) => code.includes('assert')
      ? { ok: false, error: { type: 'AssertionError', message: '', traceback: '', lineno: 1 } } : { ok: true });
    const r = await grade({ ...ex, hintOnFail: 'topla fonksiyonu a+b döndürmeli' }, 'def topla(a,b): return a*b', rt);
    expect(r.passed).toBe(false);
    expect(r.hint).toContain('topla');
  });
  it('öğrenci kodu çalışmazsa (syntax) testlere geçmeden başarısız', async () => {
    const rt = fakeRuntime((code) => !code.includes('assert')
      ? { ok: false, error: { type: 'SyntaxError', message: 'invalid syntax', traceback: '', lineno: 1 } } : { ok: true });
    const r = await grade(ex, 'def topla(', rt);
    expect(r.passed).toBe(false);
    expect(r.message).toContain('Sözdizimi');
  });
  it('expectStdout: doğru çıktı ✅, yanlış ❌', async () => {
    const rt = fakeRuntime((code) => ({ ok: true, stdout: code.includes('Merhaba') ? 'Merhaba\n' : 'Başka\n' }));
    const def = { id: 's', starterCode: '', expectStdout: 'Merhaba', solution: '' };
    expect((await grade(def, 'print("Merhaba")', rt)).passed).toBe(true);
    expect((await grade(def, 'print("X")', rt)).passed).toBe(false);
  });
});
```

- [ ] **Step 2: Test başarısız**

Run: `npx vitest run tests/runtime/grader.test.ts` → Expected: FAIL (grade yok).

- [ ] **Step 3: `src/runtime/grader.ts` yaz**

```ts
import type { ExerciseDef, GradeResult } from './types';
import type { PyRuntime } from './py-runtime';
import { humanizeError } from './errors-tr';

export async function grade(ex: ExerciseDef, studentCode: string, runtime?: PyRuntime): Promise<GradeResult> {
  const rt = runtime ?? (await import('./py-runtime')).PyRuntime.get();
  const setup = ex.setup ? ex.setup + '\n' : '';
  // 1) Öğrenci kodunu (+ setup) izole namespace'te çalıştır
  const studentRun = await rt.run(setup + studentCode, { freshNamespace: true, packages: ex.packages });
  if (!studentRun.ok && studentRun.error) {
    const h = humanizeError(studentRun.error);
    return { passed: false, message: `${h.title}. ${h.explanation}`, hint: h.hint };
  }
  // 2) stdout beklentisi (print tabanlı alıştırmalar)
  if (ex.expectStdout && !studentRun.stdout.includes(ex.expectStdout)) {
    return { passed: false, message: 'Henüz tam değil.', hint: ex.hintOnFail ?? `Beklenen çıktı: "${ex.expectStdout}"` };
  }
  // 3) Gizli testler (varsa) — kod+test birlikte izole çalışır
  if (ex.tests) {
    const testRun = await rt.run(`${setup}${studentCode}\n${ex.tests}`, { freshNamespace: true, packages: ex.packages });
    if (!testRun.ok) {
      const base = ex.hintOnFail ?? 'Beklenen sonucu üretmedi.';
      const detail = testRun.error?.type === 'AssertionError'
        ? 'Bir test koşulu sağlanmadı.' : (testRun.error ? humanizeError(testRun.error).explanation : '');
      return { passed: false, message: 'Henüz tam değil.', hint: `${base} ${detail}`.trim() };
    }
  }
  return { passed: true, message: 'Doğru! Tebrikler 🎉', hint: null };
}
```

- [ ] **Step 4: Test geçti**

Run: `npx vitest run tests/runtime/grader.test.ts` → Expected: PASS (3 test).

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat(t7): grader izole namespace değerlendirme (TDD)"
```

---

## Task 8: `<PyCell>` — çalıştırılabilir hücre (CodeMirror + e2e)

**Files:**
- Create: `src/components/PyCell.astro`, `src/components/py-cell.client.ts`
- Create: `playwright.config.ts`, `tests/e2e/cell-run.spec.ts`
- Modify: `package.json` (codemirror + playwright dep)

**Interfaces:**
- Consumes: `PyRuntime` (T6)
- Produces: MDX'te `<PyCell code="..." />` → editör + Çalıştır + çıktı/figür paneli.

- [ ] **Step 1: Bağımlılıklar**

Run: `npm install codemirror @codemirror/state @codemirror/view @codemirror/commands @codemirror/lang-python` ve `npm install -D @playwright/test && npx playwright install chromium`

- [ ] **Step 2: `PyCell.astro`**

```astro
---
interface Props { code?: string; packages?: string[]; }
const { code = "print('Merhaba Python!')", packages = [] } = Astro.props;
---
<div class="pyog-cell" data-pyog-cell data-packages={JSON.stringify(packages)}>
  <div class="pyog-editor" data-pyog-editor data-initial={code}></div>
  <div class="pyog-toolbar">
    <button type="button" data-pyog-run>▶ Çalıştır</button>
    <button type="button" data-pyog-stop hidden>■ Durdur</button>
  </div>
  <pre class="pyog-output" data-pyog-output hidden></pre>
  <div class="pyog-figures" data-pyog-figures></div>
</div>
<script>
  import '../components/py-cell.client.ts';
</script>
<style>
  .pyog-cell { display: grid; gap: .5rem; margin: 1rem 0; }
  .pyog-editor :global(.cm-editor) { border: 1px solid var(--sl-color-gray-5); border-radius: .5rem; }
  .pyog-output { background: var(--sl-color-gray-6); padding: .75rem; border-radius: .5rem; white-space: pre-wrap; }
  .pyog-output.err { color: var(--sl-color-red); }
  .pyog-figures img { max-width: 100%; }
</style>
```

- [ ] **Step 3: `py-cell.client.ts`**

```ts
import { EditorView, basicSetup } from 'codemirror';
import { python } from '@codemirror/lang-python';
import { PyRuntime } from '../runtime/py-runtime';

function mountCell(cell: HTMLElement) {
  if (cell.dataset.mounted) return;
  cell.dataset.mounted = 'true';
  const host = cell.querySelector<HTMLElement>('[data-pyog-editor]')!;
  const view = new EditorView({ doc: host.dataset.initial ?? '', extensions: [basicSetup, python()], parent: host });
  const out = cell.querySelector<HTMLElement>('[data-pyog-output]')!;
  const figs = cell.querySelector<HTMLElement>('[data-pyog-figures]')!;
  const runBtn = cell.querySelector<HTMLButtonElement>('[data-pyog-run]')!;
  const stopBtn = cell.querySelector<HTMLButtonElement>('[data-pyog-stop]')!;
  const packages: string[] = JSON.parse(cell.dataset.packages || '[]');

  stopBtn.addEventListener('click', () => PyRuntime.get().interrupt());
  runBtn.addEventListener('click', async () => {
    runBtn.disabled = true; stopBtn.hidden = false; figs.innerHTML = '';
    out.hidden = false; out.classList.remove('err'); out.textContent = 'Çalışıyor…';
    const r = await PyRuntime.get().run(view.state.doc.toString(), { packages });
    let text = r.stdout;
    if (r.result) text += (text ? '\n' : '') + r.result;
    if (r.error) { out.classList.add('err'); text += (text ? '\n' : '') + `${r.error.type}: ${r.error.message}`; }
    out.textContent = text || '(çıktı yok)';
    for (const b64 of r.figures) { const img = new Image(); img.src = 'data:image/png;base64,' + b64; figs.appendChild(img); }
    runBtn.disabled = false; stopBtn.hidden = true;
  });
}

function mountAll() { document.querySelectorAll<HTMLElement>('[data-pyog-cell]').forEach(mountCell); }
mountAll();
document.addEventListener('astro:page-load', mountAll); // Starlight view transitions
```

- [ ] **Step 4: `playwright.config.ts` (build + serve.mjs'e karşı)**

```ts
import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: 'tests/e2e',
  webServer: { command: 'npm run build && npm run serve', url: 'http://localhost:4321', timeout: 180000, reuseExistingServer: !process.env.CI },
  use: { baseURL: 'http://localhost:4321' },
});
```

- [ ] **Step 5: e2e test — bir test sayfası + çalıştırma**

Önce test sayfası: `src/content/docs/test/cell.mdx`:
```mdx
---
title: Hücre Testi
pagefind: false
---
import PyCell from '../../../components/PyCell.astro';
<PyCell code="print(6*7)" />
```
`tests/e2e/cell-run.spec.ts`:
```ts
import { test, expect } from '@playwright/test';
test('PyCell kodu çalıştırır ve çıktı gösterir', async ({ page }) => {
  await page.goto('/test/cell/');
  await page.getByRole('button', { name: '▶ Çalıştır' }).click();
  await expect(page.locator('[data-pyog-output]')).toContainText('42', { timeout: 60000 });
});
```

- [ ] **Step 6: e2e çalıştır**

Run: `npx playwright test tests/e2e/cell-run.spec.ts`
Expected: PASS — "42" çıktısı görünür (Pyodide ilk yükleme nedeniyle yavaş; timeout 60s).

- [ ] **Step 7: Commit**

```bash
git add -A && git commit -m "feat(t8): PyCell çalıştırılabilir hücre + e2e"
```

---

## Task 9: `<Exercise>` (otomatik kontrol) + `<Callout>` (e2e)

**Files:**
- Create: `src/components/Exercise.astro`, `src/components/exercise.client.ts`, `src/components/Callout.astro`
- Create: `tests/e2e/exercise-grade.spec.ts`

**Interfaces:**
- Consumes: `grade` (T7), `ExerciseDef`
- Produces: MDX'te `<Exercise id ... starterCode ... tests ... solution ... />` → editör + Kontrol Et + ipucu/çözüm.

- [ ] **Step 1: `Callout.astro`**

```astro
---
interface Props { type?: 'benzetme' | 'uyari' | 'ipucu'; title?: string; }
const { type = 'ipucu', title } = Astro.props;
const icon = { benzetme: '🧠', uyari: '⚠️', ipucu: '💡' }[type];
const head = title ?? { benzetme: 'Benzetme', uyari: 'Dikkat', ipucu: 'İpucu' }[type];
---
<aside class={`pyog-callout pyog-${type}`}><p class="pyog-callout-h">{icon} {head}</p><slot /></aside>
<style>
  .pyog-callout { border-left: 4px solid var(--sl-color-accent); padding: .5rem 1rem; margin: 1rem 0; background: var(--sl-color-gray-6); border-radius: .25rem; }
  .pyog-uyari { border-left-color: var(--sl-color-orange); }
  .pyog-callout-h { font-weight: 600; margin: 0 0 .25rem; }
</style>
```

- [ ] **Step 2: `Exercise.astro`**

```astro
---
interface Props { id: string; prompt: string; starterCode: string; setup?: string; tests?: string; expectStdout?: string; hintOnFail?: string; solution: string; packages?: string[]; }
const { id, prompt, starterCode, setup, tests, expectStdout, hintOnFail, solution, packages = [] } = Astro.props;
const def = { id, starterCode, setup, tests, expectStdout, hintOnFail, solution, packages };
---
<div class="pyog-ex" data-pyog-ex data-def={JSON.stringify(def)}>
  <p class="pyog-ex-prompt">✏️ {prompt}</p>
  <div class="pyog-editor" data-pyog-editor data-initial={starterCode}></div>
  <div class="pyog-toolbar">
    <button type="button" data-pyog-check>Kontrol Et</button>
    <button type="button" data-pyog-solution>Çözümü göster</button>
  </div>
  <div class="pyog-result" data-pyog-result hidden></div>
  <pre class="pyog-sol" data-pyog-sol hidden>{solution}</pre>
</div>
<script>import '../components/exercise.client.ts';</script>
<style>
  .pyog-ex { border: 1px solid var(--sl-color-gray-5); border-radius: .5rem; padding: 1rem; margin: 1.5rem 0; }
  .pyog-result.ok { color: var(--sl-color-green); } .pyog-result.no { color: var(--sl-color-orange); }
</style>
```

- [ ] **Step 3: `exercise.client.ts`**

```ts
import { EditorView, basicSetup } from 'codemirror';
import { python } from '@codemirror/lang-python';
import { grade } from '../runtime/grader';
import type { ExerciseDef } from '../runtime/types';

function mount(el: HTMLElement) {
  if (el.dataset.mounted) return; el.dataset.mounted = 'true';
  const def: ExerciseDef = JSON.parse(el.dataset.def!);
  const host = el.querySelector<HTMLElement>('[data-pyog-editor]')!;
  const view = new EditorView({ doc: def.starterCode, extensions: [basicSetup, python()], parent: host });
  const result = el.querySelector<HTMLElement>('[data-pyog-result]')!;
  el.querySelector('[data-pyog-check]')!.addEventListener('click', async () => {
    result.hidden = false; result.className = 'pyog-result'; result.textContent = 'Kontrol ediliyor…';
    const r = await grade(def, view.state.doc.toString());
    result.classList.add(r.passed ? 'ok' : 'no');
    result.textContent = r.passed ? `✅ ${r.message}` : `❌ ${r.message}${r.hint ? ' — ' + r.hint : ''}`;
  });
  el.querySelector('[data-pyog-solution]')!.addEventListener('click', () => {
    el.querySelector<HTMLElement>('[data-pyog-sol]')!.hidden = false;
  });
}
function all() { document.querySelectorAll<HTMLElement>('[data-pyog-ex]').forEach(mount); }
all(); document.addEventListener('astro:page-load', all);
```

- [ ] **Step 4: e2e test**

`src/content/docs/test/ex.mdx`:
```mdx
---
title: Alıştırma Testi
pagefind: false
---
import Exercise from '../../../components/Exercise.astro';
<Exercise id="t/ex1" prompt="topla(a,b) fonksiyonunu yaz." starterCode="def topla(a, b):\n    pass" tests="assert topla(2,3) == 5\nassert topla(-1,1) == 0" hintOnFail="a ile b'yi toplayıp döndür." solution="def topla(a, b):\n    return a + b" />
```
`tests/e2e/exercise-grade.spec.ts`:
```ts
import { test, expect } from '@playwright/test';
test('yanlış çözüm ❌, doğru çözüm ✅', async ({ page }) => {
  await page.goto('/test/ex/');
  const ed = page.locator('.cm-content');
  await ed.click(); await page.keyboard.press('Control+A'); await page.keyboard.type('def topla(a, b):\n    return a - b');
  await page.getByRole('button', { name: 'Kontrol Et' }).click();
  await expect(page.locator('[data-pyog-result]')).toContainText('❌', { timeout: 60000 });
  await ed.click(); await page.keyboard.press('Control+A'); await page.keyboard.type('def topla(a, b):\n    return a + b');
  await page.getByRole('button', { name: 'Kontrol Et' }).click();
  await expect(page.locator('[data-pyog-result]')).toContainText('✅', { timeout: 60000 });
});
```

- [ ] **Step 5: e2e çalıştır** — Run: `npx playwright test tests/e2e/exercise-grade.spec.ts` → Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat(t9): Exercise auto-grading + Callout + e2e"
```

---

## Task 10: PWA offline (self-host precache)

**Files:**
- Modify: `astro.config.mjs`
- Create: `public/pwa-192x192.png`, `public/pwa-512x512.png` (basit ikonlar)

**Interfaces:**
- Produces: Service worker; Pyodide + içerik precache → ilk açılıştan sonra offline.

- [ ] **Step 1: Uyumluluk kontrolü + kurulum**

Run: `npm install -D @vite-pwa/astro`
Sonra `npx astro build` dene. Astro 7 uyumsuzluğu hatası verirse: `@vite-pwa/astro` yerine `npm install -D vite-plugin-pwa` kullan ve `astro.config.mjs`'in `vite.plugins`'ine `VitePWA({...})` ekle (aynı workbox config). Her iki yolda da workbox config aynıdır.

- [ ] **Step 2: `astro.config.mjs`'e PWA ekle**

`integrations` dizisine (Starlight'tan sonra):
```js
import AstroPWA from '@vite-pwa/astro';
// ...
AstroPWA({
  registerType: 'autoUpdate',
  injectRegister: 'auto',
  manifest: {
    name: 'Python Öğretici', short_name: 'PyOgretici',
    description: 'Tarayıcıda çalışan offline Python eğitimi',
    theme_color: '#1e1e2e', background_color: '#1e1e2e', display: 'standalone', start_url: '/',
    icons: [
      { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
      { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
    ],
  },
  workbox: {
    globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2,wasm,whl,zip,data,json,mjs}'],
    maximumFileSizeToCacheInBytes: 50 * 1024 * 1024,
    navigateFallback: '/',
    cleanupOutdatedCaches: true, clientsClaim: true, skipWaiting: true,
  },
}),
```

- [ ] **Step 3: İkonlar** — 192×192 ve 512×512 düz renkli PNG oluştur (placeholder kabul; `public/` altına koy).

- [ ] **Step 4: Build + SW doğrula**

Run: `npm run build`
Expected: `dist/sw.js` ve `dist/manifest.webmanifest` üretilir; build hatasız (maximumFileSize aşımı yok).

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat(t10): PWA offline (self-host Pyodide precache)"
```

---

## Task 11: JupyterLite serbest pratik (build + iframe gömme)

**Files:**
- Create: `scripts/build-jupyterlite.mjs`, `src/components/JupyterLite.astro`
- Create: `src/content/docs/pratik.mdx`
- Modify: `package.json`, `.gitignore` (public/jupyterlite)

**Interfaces:**
- Produces: `public/jupyterlite/` (statik JupyterLite REPL), `/pratik/` sayfası.

- [ ] **Step 1: JupyterLite'ı build et (Python/uv gerekir)**

`scripts/build-jupyterlite.mjs` (uv ile izole, çıktıyı public'e koyar):
```js
import { execSync } from 'node:child_process';
execSync('uv run --with "jupyterlite-core==0.7.*" --with "jupyterlite-pyodide-kernel==0.7.*" ' +
  'jupyter lite build --output-dir public/jupyterlite', { stdio: 'inherit' });
console.log('JupyterLite → public/jupyterlite');
```
Run: `node scripts/build-jupyterlite.mjs`
Expected: `public/jupyterlite/repl/index.html` oluşur.

- [ ] **Step 2: `JupyterLite.astro`**

```astro
---
interface Props { code?: string; height?: number; }
const { code = '', height = 600 } = Astro.props;
const params = new URLSearchParams({ kernel: 'python', toolbar: '1', theme: 'JupyterLab Dark' });
if (code) { params.set('code', code); }
---
<iframe class="pyog-jl" src={`/jupyterlite/repl/index.html?${params.toString()}`} height={height} loading="lazy" title="JupyterLite Pratik"></iframe>
<style>.pyog-jl { width: 100%; border: 1px solid var(--sl-color-gray-5); border-radius: .5rem; }</style>
```

- [ ] **Step 3: `src/content/docs/pratik.mdx`**

```mdx
---
title: Serbest Pratik
description: İstediğin Python kodunu özgürce dene
---
import JupyterLite from '../../components/JupyterLite.astro';

Burada öğrendiklerini özgürce deneyebilirsin. Aşağıdaki defter tamamen senin.

<JupyterLite />
```

- [ ] **Step 4: `package.json` + `.gitignore`**

`package.json` `prebuild` script'ine ekle: `"prebuild": "node scripts/build-jupyterlite.mjs"`. `.gitignore`'a: `public/jupyterlite/`.

- [ ] **Step 5: Doğrula** — Run: `npm run build && npm run serve`, tarayıcıda `/pratik/` → JupyterLite REPL yüklenir, `print(1+1)` çalışır. (Manuel/Playwright smoke.)

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat(t11): JupyterLite serbest pratik gömme"
```

---

## Task 12: `ProgressStore` — IndexedDB ilerleme (TDD)

**Files:**
- Create: `src/stores/progress.ts`, `tests/stores/progress.test.ts`

**Interfaces:**
- Produces: `ProgressStore` (sözleşmedeki imza). T13-14 ders tamamlanınca `markLessonComplete` çağırır.

- [ ] **Step 1: Failing test (fake-indexeddb)**

`tests/stores/progress.test.ts`:
```ts
import { describe, it, expect, beforeEach } from 'vitest';
import 'fake-indexeddb/auto';
import { ProgressStore } from '../../src/stores/progress';

describe('ProgressStore', () => {
  let store: ProgressStore;
  beforeEach(() => { (ProgressStore as any)._i = null; store = ProgressStore.get(); });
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
```

- [ ] **Step 2: Test başarısız** — Run: `npx vitest run tests/stores/progress.test.ts` → FAIL.

- [ ] **Step 3: `src/stores/progress.ts`**

```ts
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
```

- [ ] **Step 4: Test geçti** — Run: `npx vitest run tests/stores/progress.test.ts` → PASS (3).

- [ ] **Step 5: Exercise'i progress'e bağla** — `exercise.client.ts`'te kontrol sonucu sonrası ekle:
```ts
import { ProgressStore } from '../stores/progress';
// ... grade sonrası:
const [lessonId] = def.id.split(/\/(?=[^/]*$)/);
await ProgressStore.get().markExercise(lessonId, def.id, r.passed);
```

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat(t12): ProgressStore IndexedDB (TDD) + Exercise bağlama"
```

---

## Task 13: İçerik — Track 1 (Başlangıç & Ortam)

**Files:**
- Create: `src/content/docs/01-baslangic/` altında ders MDX'leri.

**Interfaces:** Consumes: `<PyCell>`, `<Exercise>`, `<Callout>`. Her ders sabit iskeleti (Global Constraints) izler.

**Dersler (her biri ayrı MDX, sırayla):**

| Dosya | Hedef | Zorunlu öğeler |
|-------|-------|----------------|
| `python-nedir.mdx` | Python nedir, nerede kullanılır (kavram) | `<Callout type="benzetme">` |
| `nasil-calisir.mdx` | Kod nasıl çalışır, yorumlayıcı (interpreter) nedir | `<PyCell>` |
| `ilk-program.mdx` | `print` ile ilk çıktı | `<PyCell>` + `<Exercise>` |
| `bu-uygulamayi-kullanma.mdx` | Hücreler, Çalıştır, alıştırma, pratik nasıl çalışır | `<PyCell>` |

- [ ] **Step 1: Şablon ders olarak `ilk-program.mdx`'i tam yaz**

```mdx
---
title: İlk Programım
description: print ile ekrana ilk yazını yazdır
---
import PyCell from '../../../components/PyCell.astro';
import Exercise from '../../../components/Exercise.astro';
import { Aside } from '@astrojs/starlight/components';

## 🎯 Hedef
Bu derste ekrana kendi yazını yazdırmayı öğreneceksin — her programcının ilk adımı.

## 🧠 Sezgi
Bilgisayara "şunu ekrana yaz" demenin yolu `print` (yazdır) komutudur. Tıpkı bir kâğıda not düşmek gibi: tırnak içine ne yazarsan onu gösterir.

## 📖 Kavram
`print()` bir **fonksiyondur** (belirli bir işi yapan hazır komut). Parantezin içine tırnak (`"..."`) arasında bir **metin (string)** koyarsın.

## ▶️ Deneyelim
Aşağıdaki **Çalıştır**'a bas:

<PyCell code={`print("Merhaba, dünya!")`} />

## 🔬 Adım adım
- `print` → "yazdır" komutu
- `( )` → komuta ne vereceğini parantezle belirtirsin
- `"Merhaba, dünya!"` → ekrana çıkacak metin (tırnak şart)

<Aside type="caution" title="Sık hata">Tırnağı unutursan Python metni değişken sanır ve hata verir. Metin her zaman tırnak içinde olur.</Aside>

## ✏️ Alıştırma
Kendi adını ekrana yazdır.

<Exercise
  id="01-baslangic/ilk-program/ex1"
  prompt={`print kullanarak ekrana tam olarak şunu yaz: Ben Python öğreniyorum`}
  starterCode={`# buraya yaz`}
  expectStdout={`Ben Python öğreniyorum`}
  hintOnFail={`print("...") biçiminde, tırnak içinde yaz.`}
  solution={`print("Ben Python öğreniyorum")`}
/>

## 📝 Özet
- `print()` ekrana yazdırır
- Metinler tırnak (`"..."`) içinde olur
```

> `expectStdout` alanı T7 grader'da zaten desteklenir — `tests` gerekmez, öğrencinin çıktısı bu metni içeriyorsa geçer.

- [ ] **Step 2: Kalan 3 dersi tabloya göre yaz** (her biri iskeleti izler: Hedef→Sezgi→Kavram→PyCell→Adım→Callout→Özet; `ilk-program` dışında alıştırma opsiyonel).

- [ ] **Step 3: Build + smoke** — Run: `npm run build` → hata yok; `/01-baslangic/ilk-program/` render olur.

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat(t13): Track 1 Başlangıç içeriği (4 ders)"
```

---

## Task 14: İçerik — Track 2 (Temeller) + grafikli/grade'li dersler

**Files:**
- Create: `src/content/docs/02-temeller/` altında ders MDX'leri.

**Dersler:**

| Dosya | Hedef | Öğeler |
|-------|-------|--------|
| `degiskenler.mdx` | Değişken (etiketli kutu) — atama | `<PyCell>` + `<Exercise>` (grade'li) |
| `veri-tipleri.mdx` | int/float/str/bool | `<PyCell>` |
| `aritmetik.mdx` | `+ - * / // % **`, işlem önceliği | `<PyCell>` + `<Exercise>` |
| `metinler.mdx` | string metotları, f-string | `<PyCell>` + `<Exercise>` |
| `tip-donusumu.mdx` | int()/str()/float(), input | `<PyCell>` |
| `ilk-grafik.mdx` | matplotlib ile basit çizim (motivasyon) | `<PyCell packages={['matplotlib']}>` |

- [ ] **Step 1: `degiskenler.mdx`'i grade'li tam yaz** (iskelet + bir hesaplama alıştırması). Alıştırma:
```mdx
<Exercise
  id="02-temeller/degiskenler/ex1"
  prompt="yaricap = 5 olsun. Dairenin alanını (pi*r*r, pi=3.14) hesaplayıp 'alan' değişkenine ata."
  starterCode={`yaricap = 5\n# alan = ...`}
  tests={`assert abs(alan - 78.5) < 0.01`}
  hintOnFail={`alan = 3.14 * yaricap * yaricap`}
  solution={`yaricap = 5\nalan = 3.14 * yaricap * yaricap`}
/>
```

- [ ] **Step 2: `ilk-grafik.mdx`'i matplotlib `<PyCell>` ile yaz** (figür dönüşünü kanıtlar):
```mdx
<PyCell packages={['matplotlib','numpy']} code={`import matplotlib.pyplot as plt\nplt.plot([1,2,3,4],[1,4,9,16])\nplt.title("Kareler")`} />
```

- [ ] **Step 3: Kalan dersleri yaz** (tablo + iskelet).

- [ ] **Step 4: e2e — grade'li alıştırma + matplotlib figür**

`tests/e2e/track2.spec.ts`:
```ts
import { test, expect } from '@playwright/test';
test('değişken alıştırması doğru çözümle ✅', async ({ page }) => {
  await page.goto('/02-temeller/degiskenler/');
  const ed = page.locator('.pyog-ex .cm-content').first();
  await ed.click(); await page.keyboard.press('Control+A');
  await page.keyboard.type('yaricap = 5\nalan = 3.14 * yaricap * yaricap');
  await page.getByRole('button', { name: 'Kontrol Et' }).click();
  await expect(page.locator('[data-pyog-result]').first()).toContainText('✅', { timeout: 60000 });
});
test('matplotlib figürü gösterilir', async ({ page }) => {
  await page.goto('/02-temeller/ilk-grafik/');
  await page.getByRole('button', { name: '▶ Çalıştır' }).click();
  await expect(page.locator('[data-pyog-figures] img')).toBeVisible({ timeout: 90000 });
});
```

- [ ] **Step 5: Çalıştır** — Run: `npx playwright test tests/e2e/track2.spec.ts` → PASS.

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat(t14): Track 2 Temeller içeriği + grafik/grade e2e"
```

---

## Task 15: Faz 0 kabul testi (offline + uçtan uca)

**Files:**
- Create: `tests/e2e/offline-acceptance.spec.ts`
- Modify: `src/content/docs/` test sayfalarını sil (`test/` klasörü) — üretim temizliği.

**Interfaces:** Tüm sistemi uçtan uca doğrular (spec §12 "Faz 0 bitti sayılır" kriteri).

- [ ] **Step 1: Test sayfalarını kaldır** — `src/content/docs/test/` sil (e2e testleri kendi sayfalarını oluşturmuyorsa, üretim track sayfalarını hedefle).

- [ ] **Step 2: Offline kabul testi**

`tests/e2e/offline-acceptance.spec.ts`:
```ts
import { test, expect } from '@playwright/test';
test('offline: SW kurulduktan sonra ağ kapalıyken hücre çalışır', async ({ page, context }) => {
  await page.goto('/02-temeller/ilk-grafik/');
  // SW + Pyodide precache için ilk çalıştırma (online)
  await page.getByRole('button', { name: '▶ Çalıştır' }).click();
  await expect(page.locator('[data-pyog-figures] img')).toBeVisible({ timeout: 120000 });
  // Service worker aktif olana kadar bekle
  await page.waitForFunction(() => navigator.serviceWorker?.controller != null, { timeout: 30000 });
  // Ağı kapat, yeniden yükle, tekrar çalıştır
  await context.setOffline(true);
  await page.reload();
  await page.getByRole('button', { name: '▶ Çalıştır' }).click();
  await expect(page.locator('[data-pyog-figures] img')).toBeVisible({ timeout: 120000 });
});
```

- [ ] **Step 3: Tüm test paketini çalıştır**

Run: `npx vitest run && npx playwright test`
Expected: Tüm unit + e2e PASS.

- [ ] **Step 4: Tam build doğrulaması**

Run: `npm run build`
Expected: Hatasız; `dist/sw.js`, Pagefind index, tüm sayfalar üretilir.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat(t15): Faz 0 offline kabul testi + temizlik"
```

---

## Faz 0 — Kabul Kriterleri (spec §12 ile birebir)

- [ ] Yeni başlayan biri `npm run start` ile açıp `/01-baslangic/`'ten başlayabiliyor
- [ ] Canlı kod çalıştırıyor (`<PyCell>` → stdout + matplotlib figürü)
- [ ] Alıştırmaları otomatik kontrol ediyor (`<Exercise>` → ✅/❌ + Türkçe ipucu)
- [ ] Sonsuz döngü nazikçe kesiliyor (timeout → "Kodun çok uzun sürdü")
- [ ] İlerleme kaydediliyor (IndexedDB)
- [ ] Serbest pratik çalışıyor (`/pratik/` JupyterLite)
- [ ] **İnternetsiz çalışıyor** (SW precache sonrası offline)
- [ ] Track 1 (4 ders) + Track 2 (6 ders) tam ve render oluyor
