# Python · by Armert Labs

Tamamen lokal/offline çalışan, tarayıcı tabanlı Türkçe Python öğrenme uygulaması — **Armert Labs**. Pyodide ile Python kodu tarayıcıda çalışır; sunucu, bulut veya internet bağlantısı gerekmez. Sıfırdan ileri seviyeye **53 modül / 743 ders** (temellerden veri bilimi, ML, yazılım mühendisliği ve mekatronik/robotiğe). Yayın: `https://python.armert.com.tr`.

## Hızlı Başlangıç

```bash
npm install        # Pyodide'ı self-host için indirir (postinstall)
npm run start      # Proje build eder, COOP/COEP başlıklı sunucu başlatır
```

Uygulama http://localhost:4321 adresinde açılır.

> **Not:** `uv` kurulu olmalı — JupyterLite build adımı için gereklidir.

## Gereksinimler

| Araç | Versiyon | Neden |
|------|----------|-------|
| Node.js | 18+ | Build ve sunucu |
| `uv` | güncel | JupyterLite build (`scripts/build-jupyterlite.mjs`) |

## Build Adımları

1. **`scripts/fetch-pyodide.mjs`** — `postinstall` sırasında çalışır; Pyodide dosyalarını `public/pyodide/` altına kopyalar (self-host).
2. **`scripts/build-jupyterlite.mjs`** — `prebuild` sırasında çalışır; `uv` ile JupyterLite'ı `public/jupyterlite/` altına derler. Daha önce derlenmişse atlar (skip-if-exists).

## COOP / COEP Zorunluluğu

`SharedArrayBuffer` (Pyodide worker iletişimi için zorunlu) tarayıcıda yalnızca **Cross-Origin Isolated** sayfada çalışır. `serve.mjs` her yanıtta şu başlıkları ekler:

```
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
```

`npm run dev` bu başlıkları **eklemez** — interaktif Python hücreleri yalnızca `npm run start` ile düzgün çalışır.

## Komutlar

| Komut | Açıklama |
|-------|----------|
| `npm install` | Bağımlılıkları yükler + Pyodide indirir |
| `npm run start` | Build eder ve COOP/COEP sunucusu başlatır |
| `npm run build` | Yalnızca build (dist/) |
| `npm test` | Vitest birim testleri |
| `npm run test:e2e` | Playwright uçtan-uca testler |
