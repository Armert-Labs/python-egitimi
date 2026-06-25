# PythonÖğretici — Tasarım Dokümanı (Spec)

**Tarih:** 2026-06-25
**Durum:** Onay bekliyor (brainstorming → writing-plans köprüsü)
**Kaynak istek:** `zero.md` — sıfırdan ileri seviyeye, tamamen lokal/tarayıcı tabanlı, canlı kod çalıştırmalı, öğretici Python rehberi.

---

## 1. Amaç ve Vizyon

Bir insanı **sıfırdan** alıp **ileri seviye, kendi kodunu yazabilen** bir Python geliştiricisine dönüştüren; veri bilimi, makine öğrenmesi, web/API geliştirme, masaüstü uygulama ve otomasyon dahil geniş bir yelpazede yetkinlik kazandıran, **tamamen lokalde / tarayıcıda** çalışan etkileşimli bir öğrenme uygulaması.

**Pedagojik ilkeler (`zero.md`'den, değişmez):**
- Sade, anlaşılır, özümsetici dil — "hiç bilmeyen birine / küçük bir çocuğa anlatır gibi".
- Teknik terimler parantez içinde açıklanır (örn. "değişken (bir değeri sakladığımız etiketli kutu)").
- Örneklendirici, **proje odaklı** ilerleyiş.
- **2026 standartları** (Python 3.14, modern araç zinciri).
- Öğrenci yazdığı kodu **canlı görür ve kontrol eder** (otomatik geri bildirim).

---

## 2. Hedef Kitle ve Öğrenme Hedefleri

- **Birincil kitle:** Programlamayı hiç bilmeyen, Türkçe öğrenmek isteyen mutlak başlangıç seviyesi.
- **Bitirme hedefi:** Öğrenci; temel Python + veri yapıları + OOP + hata yönetimi + dosya/SQL + veri bilimi (numpy/pandas/görselleştirme/istatistik) + temel makine öğrenmesini **tarayıcıda canlı** öğrenir; web/GUI/scraping/ağır ML'i **Pro Mod** (yerel kurulum) ile gerçek ortamda uygular. Sonunda kendi uçtan uca projesini yazabilir.

---

## 3. Kararlar Özeti (brainstorming forkları)

| Karar | Seçim | Gerekçe |
|-------|-------|---------|
| **Mimari** | Hibrit: tarayıcı çekirdeği + yerel "Pro Mod" | Kapsamı maksimumda tutar, başlangıç sürtünmesini sıfırlar |
| **Deneyim** | Kitap-tarzı site + gömülü çalıştırılabilir hücreler + JupyterLite | İçerik = markdown → 100+ konu ölçeklenir; yeni başlayan için en akıcı |
| **Değerlendirme** | Otomatik kontrol (Pyodide assert) + modül-sonu mini projeler | "Kontrol etsin + proje odaklı" isteğini karşılar; sunucusuz |
| **Fazlama** | Dikey dilim önce (platform + Temeller), sonra modül-modül | En düşük risk; şablon erken oturur |
| **Dağıtım** | Tamamen yerel paketli (Pyodide + wheel'ler repoda) | Gerçek %100 offline; "tamamen localde" isteğine sadık |
| **Hücre motoru** | Özel Pyodide Web Worker (hücreler + grader aynı runtime) | Auto-grading/Türkçe hata/timeout/matplotlib için tam kontrol |

---

## 4. Doğrulanmış Teknoloji Yığını (2026)

> Tüm sürümler **pinli ve self-host**. CDN kullanılmaz (dev dalı paket sürümünü değiştirip build'i kırabilir; ayrıca offline şartı).

| Katman | Seçim | Sürüm | Gerekçe |
|--------|-------|-------|---------|
| Site motoru | **Astro Starlight** | latest | MDX içi island'lar, yerleşik TR i18n, **Pagefind ile offline arama** (Docusaurus'un Algolia'sı online ister), hızlı statik build |
| Çalıştırma motoru | **Pyodide** (tek paylaşımlı Web Worker) | **314.0.0** (Python 3.14.2) | Tüm "canlı" yetenek bunun üstünde; worker zorunlu (ana thread bloklanmasın) |
| Ders hücresi | Özel `<PyCell>` (CodeMirror 6 + Run) | — | Grader ile aynı worker'ı paylaşır; tek Pyodide yüklemesi |
| Serbest sandbox | Gömülü **JupyterLite** (iframe) | **0.7.6** | Tam not defteri deneyimi; 0.8.0 (23 Haz 2026) üretim için çok taze |
| Auto-grading | **futurecoder deseni** (`python_runner`) | — | İzole namespace + gizli test ayrı namespace |
| Dostane hata | `friendly_traceback` + **özel Türkçe sözlük** | — | friendly_traceback'in TR çevirisi yok; kendi eşlememizi yazıyoruz |
| Offline/PWA | **vite-plugin-pwa** (Workbox) | 1.3.0 | App shell precache + Pyodide/wheel runtimeCaching (CacheFirst) |
| Pro-mod kurulum | **uv** (Astral) + JupyterLab | 0.11.x | Tek binary: Python sürümü + venv + paket; pip'ten 10-20x hızlı |

### 4.1 Bileşen Sınırları (her biri tek sorumluluk, bağımsız test edilebilir)

| Birim | Sorumluluk | Arayüz | Bağımlılık |
|-------|-----------|--------|-----------|
| `content/*.mdx` | Saf ders içeriği (mantık yok) | Starlight render | — |
| `PyRuntime` (worker) | Pyodide yaşam döngüsü, kod çalıştırma, çıktı yakalama | `run(code, ns) → {stdout, stderr, result, figures, error}` | Pyodide |
| `<PyCell>` | Editör + Run + çıktı paneli | PyRuntime tüketir | PyRuntime |
| `<Exercise>` | PyCell + gizli test + kontrol/ipucu/çözüm UI | Grader tüketir | PyRuntime, Grader |
| `Grader` | Test koşturma, izolasyon, pass/fail | `grade(studentCode, tests) → {passed, hint}` | PyRuntime |
| `errors-tr` | Ham traceback → sade Türkçe hata + satır | `humanize(error) → {tr, line, hint}` | — |
| `matplotlib-bridge` | Agg backend → savefig → base64 PNG | worker içinde enjekte | matplotlib |
| `ProgressStore` | İlerleme/seri/rozet kalıcılığı | IndexedDB sarmalayıcı | IndexedDB |
| `JupyterLite` | Serbest pratik (gömülü iframe) | iframe + URL parametreleri | — |

### 4.2 Veri Akışı

```
Öğrenci kod yazar
   │
   ▼
<PyCell> ──► PyRuntime (Web Worker, Pyodide) ──► {stdout, figures, error}
   │                                                   │
   │                                                   ▼
   │                                           errors-tr.humanize()
   │                                                   │
   ▼                                                   ▼
<Exercise> ──► Grader (izole ns + gizli test) ──► {passed, hint}
                       │
                       ▼
                ProgressStore (IndexedDB) ──► rozet / ilerleme UI
```

### 4.3 Hata Yönetimi (kritik kararlar)

- **Pyodide yükleme hatası:** "Yeniden dene" + offline durum mesajı.
- **Öğrenci kodu hatası:** Ham traceback gösterilmez → **sadeleştirilmiş Türkçe** hata + satır no + ipucu (`errors-tr`).
- **Sonsuz döngü (kaçınılmaz `while True`):** İki katmanlı koruma:
  1. Birincil: `SharedArrayBuffer` + `pyodide.setInterruptBuffer` (COOP/COEP header şart).
  2. Garantili fallback: ana thread `setTimeout` → `worker.terminate()` + sıcak yedek worker re-init.
  Öğrenciye: "Kodun çok uzun sürdü, durdurdum" (çökme yerine nazik uyarı).

---

## 5. Yetenek Matrisi (kanıtlı — Pyodide 314.0.0)

### A) 🟢 TARAYICIDA CANLI (kurulum gerektirmez)

| Konu grubu | Durum | Notlar |
|-----------|-------|--------|
| Temel Python (3.14) | ✅ Tam | f-string, match-case, pathlib, dataclasses |
| Veri yapıları | ✅ Tam | — |
| OOP | ✅ Tam | — |
| Hata yönetimi | ✅ Tam | `friendly_traceback` + Türkçe sözlük |
| Dosya / JSON | ✅ Canlı (MEMFS) | **In-memory; kalıcı disk yok**, oturum kapanınca uçar — öğretimde belirtilecek |
| SQL (sqlite3) | ✅ Canlı | 314.0.0'da stdlib'e **gömülü**; in-memory |
| Modül / paket | ✅ Tam | — |
| Fonksiyonel (map/filter/lambda/decorator) | ✅ Tam | — |
| numpy / pandas | ✅ Canlı | numpy 2.4.3, pandas 3.0.2 ön-derli. **Sınır:** ~2 GB bellek tavanı (büyük veri çöker → küçük öğretim setleri) |
| matplotlib / seaborn | ⚠️ Canlı (statik) | matplotlib 3.10.8 ön-derli, seaborn micropip. **Sadece statik/inline PNG**; interaktif ipympl bozuk |
| İstatistik / olasılık | ✅ Canlı | scipy 1.17.1, statsmodels 0.14.6, sympy 1.14.0 ön-derli |
| Temel ML (scikit-learn) | ⚠️ Canlı (kısıtlı) | sklearn 1.8.0 ön-derli. **`n_jobs=1` zorunlu** (thread yok); büyük veri bellek tavanı |
| Feature engineering | ✅ Canlı | pandas/numpy/sklearn preprocessing yeterli |

### B) 🟠 PRO MOD (yerel `uv` kurulumu)

| Konu grubu | Neden tarayıcıda çalışmaz (doğrulandı) | Pro-mod çözüm |
|-----------|----------------------------------------|---------------|
| Tkinter | stdlib'den kaldırıldı (WASM'da yok) | `uv venv` + native Python |
| PyQt5 | Qt/native GUI yok | `uv pip install pyqt5` |
| Flask / FastAPI / Django | Gerçek port/socket dinleyemez (sandbox) | `uv pip install fastapi uvicorn` → gerçek `:8000` |
| ORM (kalıcı) | Sunucu + kalıcı DB gerekir | Yerel Postgres / SQLite dosyası |
| Selenium | Harici tarayıcı süreci, subprocess yok | Yerel webdriver |
| Scrapy | Twisted + ham TCP socket | Yerel kurulum |
| Ağır ML (TensorFlow / PyTorch) | Ön-derli WASM wheel yok | `uv pip install torch` (gerekirse conda+CUDA) |

> **Web framework nüansı (öğretim metninde belirtilecek):** Flask/FastAPI tarayıcıda *istek işleme mantığını* (WSGI/ASGI köprüsü) "demo modu"nda gösterebilir — bu emülasyon değil gerçek request handling. Ama gerçek port dinleme, kalıcı paylaşımlı DB ve thread/multiprocessing **Pro Mod**'a aittir. Konumlandırma: "tarayıcıda kavra → Pro Mod'da gerçeğini kur".

---

## 6. Müfredat Haritası (sıfır → senior, 46 track / 10 faz)

> **Kapsam kararı (kullanıcı direktifi):** Müfredat `zero.md` ile sınırlı değil. 11 domainde derin araştırma (177 modül, 1653 aday ders — tam liste: `curriculum-research-raw.md`) + adversarial senior-lens kritiği ile **bir senior/staff Python mühendisinin bilmesi gereken her şeyi** kapsayacak şekilde genişletildi. Aşağıdaki track'ler **modül** düzeyinde; her track'in detaylı dersleri kendi Faz planında (`writing-plans`) üretilir.

🟢 = tarayıcıda canlı · 🟠 = Pro Mod (yerel `uv`) · 🟡 = karışık

### FAZ A — Çekirdek (🟢, mutlak sıfırdan sağlam Python'a)

| # | Track | Modüller | Mod |
|---|-------|----------|-----|
| 1 | Başlangıç & Ortam | Python nedir, kod nasıl çalışır, REPL, ilk program, uygulamayı kullanma | 🟢 |
| 2 | Temeller | Değişkenler, veri tipleri, aritmetik, string + metotları, f-string, input, tip dönüşümü, bool | 🟢 |
| 3 | Veri Yapıları | Liste + slicing, tuple, set, sözlük, nested, "hangi yapıyı seçmeli" | 🟢 |
| 4 | Kontrol Akışı | Karşılaştırma/mantık, if/elif/else, match-case, for, while, break/continue/pass, range/enumerate/zip | 🟢 |
| 5 | Fonksiyonlar | def/return, *args/**kwargs, scope (LEGB), lambda, first-class, recursion, docstring | 🟢 |
| 6 | Hata Yönetimi & Debug | Exception türleri, try/except/finally/else, raise, custom exception, pdb temel | 🟢 |
| 7 | Modüller, Paketler & Ortam | import, stdlib turu, kendi modülün, `__name__`/`__main__`, pip + **uv**, venv | 🟢 |
| 8 | Dosyalar & Veri Formatları | open/`with`, metin/CSV, JSON, pathlib, pickle (güvenlik) | 🟢 |
| 9 | OOP Temelleri ⭐ | class/object (mantık kavratma), `__init__`, encapsulation, inheritance, polymorphism, abstraction, dunder temel, dataclass, type hints giriş | 🟢 |

### FAZ B — Orta: Dil & Ekosistem Derinliği (🟢)

| # | Track | Modüller | Mod |
|---|-------|----------|-----|
| 10 | Pythonic & Fonksiyonel | Comprehension'lar, map/filter/reduce, functools, itertools, generators/iterators, lazy evaluation | 🟢 |
| 11 | Decorators & Closures | Closure, parametreli decorator, class decorator, `functools.wraps` | 🟢 |
| 12 | Python Veri Modeli | Dunder protokolleri derin, properties, descriptors, context managers/contextlib | 🟢 |
| 13 | İleri Tipleme & Modern Python | PEP 604/695, Protocol, TypedDict, Literal, overload, narrowing; 3.12–3.14 özellikleri; pattern matching ileri | 🟢 |
| 14 | Stdlib Ustalığı | collections, datetime/zoneinfo, re (regex), logging, enum, decimal/statistics, argparse/click/typer (CLI), subprocess, config (tomllib) | 🟡 |
| 15 | CS Temelleri: Algoritma & Veri Yapıları | Big-O, dizi/bağlı liste/stack/queue/hash, arama/sıralama/recursion, ağaç/graf; sayı sistemleri, unicode/encoding, float gerçeği | 🟢 |

### FAZ C — Veri & Veritabanı (çoğu 🟢)

| # | Track | Modüller | Mod |
|---|-------|----------|-----|
| 16 | SQL & İlişkisel Model | DB temel, SELECT→JOIN, window/CTE, index/query plan, transaction/ACID, normalizasyon, Python+sqlite3 (DB-API) | 🟢 |
| 17 | NumPy | ndarray, dtype, indexing, view/copy, broadcasting, vectorization, ufuncs, random/seed | 🟢 |
| 18 | pandas (+ polars) | Series/DataFrame, SettingWithCopy, temizleme, groupby, merge, reshape/pivot/multiindex, zaman serisi, performans; polars tanıtım | 🟢 |
| 19 | İstatistik & Olasılık | Veri okuryazarlığı, betimleyici, dağılımlar, olasılık, çıkarımsal (güven aralığı/bootstrap), hipotez testleri (t/ANOVA/ki-kare/p), korelasyon | 🟢 |
| 20 | Görselleştirme & EDA | Matplotlib derin, seaborn, plotly tanıtım, sistematik EDA metodolojisi, veri seti hikayeleri | 🟢 |

### FAZ D — Makine Öğrenmesi (🟢 sklearn + 🟠 derin öğrenme)

| # | Track | Modüller | Mod |
|---|-------|----------|-----|
| 21 | ML Temelleri & Veri Hazırlama | Problemi çerçeveleme, leakage-free hazırlık, feature engineering (encoding/scaling/selection/SMOTE), sklearn pipeline/ColumnTransformer | 🟢 (`n_jobs=1`) |
| 22 | Denetimli & Denetimsiz Öğrenme | Regresyon/sınıflandırma algoritmaları, metrikler/iş maliyeti, CV/hyperparameter, bias-variance/overfitting/regularization, kümeleme/boyut indirgeme | 🟢 |
| 23 | Derin Öğrenme & Modern AI | PyTorch temelleri, CV tanıtım, NLP/transformer sezgisi, LLM/RAG mühendisliğine giriş | 🟠 |
| 24 | MLOps & Üretim | Model deployment/serving, deney takip/registry, monitoring/drift/yeniden eğitim, büyük veri & ölçekli ML | 🟠 |

### FAZ E — Yazılım Mühendisliği (senior pratikler)

| # | Track | Modüller | Mod |
|---|-------|----------|-----|
| 25 | Test Disiplini | pytest temel, fixtures/parametrize/mocking, TDD/coverage/property-based (hypothesis) | 🟢 |
| 26 | Git & Sürüm Kontrolü | Senior iş akışı, branch stratejileri, rebase, PR akışı, conflict çözme | 🟡 |
| 27 | Modern Tooling & Paketleme | uv/ruff/mypy/pre-commit, src layout proje yapısı, PyPI'a yayınlama | 🟠 |
| 28 | Temiz Kod & Tasarım | Clean Code/SOLID/refactoring, GoF desenleri (Python idiyomu), mimari desenler (katmanlı/domain modelleme), dependency injection | 🟢 |
| 29 | Hata Ayıklama & Gözlemlenebilirlik | pdb/debugger metodolojisi, structured logging, profiling/darboğaz bulma | 🟡 |

### FAZ F — Eşzamanlılık & Performans (çoğu 🟠)

| # | Track | Modüller | Mod |
|---|-------|----------|-----|
| 30 | Eşzamanlılık Temelleri | Concurrency vs parallelism vs async, **GIL gerçeği** | 🟡 |
| 31 | threading / multiprocessing / concurrent.futures | Thread senkronizasyon, gerçek paralellik, yüksek-seviye API | 🟠 |
| 32 | async/await & asyncio | Event loop internals, structured concurrency (TaskGroup), async context/iterators, aiohttp/httpx/asyncpg | 🟠 |
| 33 | Performans | Profiling (cProfile/line_profiler), Big-O, vectorization/Cython/numba/PyPy, bellek, free-threading/JIT geleceği | 🟡 |

### FAZ G — Web, API & Backend (🟠)

| # | Track | Modüller | Mod |
|---|-------|----------|-----|
| 34 | HTTP & REST Tasarımı | Protokolü gerçekten anlamak, REST olgunluğu, Pydantic v2 ile doğrulama/modelleme | 🟡 |
| 35 | FastAPI Derin | Async, dependency injection, auth/JWT, OpenAPI, test | 🟠 |
| 36 | Flask & Django/DRF | Mikro-framework felsefesi; Django MVT/ORM/admin/DRF | 🟠 |
| 37 | Veri Katmanı (ORM) | SQLAlchemy 2.0 (Core+ORM, Unit of Work), Alembic migration, zero-downtime | 🟠 |
| 38 | İleri Backend | GraphQL/WebSocket, caching/Redis/rate limiting, Celery background jobs, web güvenliği (OWASP) | 🟠 |
| 39 | NoSQL & Veri Mühendisliği | Redis/MongoDB, veri ambarı/star schema, ETL/pipeline (idempotency), Airflow/dbt, DuckDB/Dask/PySpark, veri madenciliği | 🟠 |

### FAZ H — Uygulama Alanları (🟠)

| # | Track | Modüller | Mod |
|---|-------|----------|-----|
| 40 | Masaüstü GUI | Olay güdümlü programlama, Tkinter (sıfır→üretim), PyQt5/PySide6 (signals, Model/View), PyInstaller paketleme | 🟠 |
| 41 | Otomasyon, Scraping & CLI | requests/httpx, BeautifulSoup, Selenium/Playwright, Scrapy, scraping etiği, CLI araçları (rich), schedule, openpyxl/PDF | 🟠 |

### FAZ I — Üretim & DevOps (🟠)

| # | Track | Modüller | Mod |
|---|-------|----------|-----|
| 42 | Linux/Shell & Ortam | Üretim ortamının dili, 12-factor app, secret/config yönetimi | 🟠 |
| 43 | Docker | Image/container/compose, multi-stage build, image güvenliği/optimizasyon | 🟠 |
| 44 | CI/CD & Bulut | GitHub Actions (otomatik test/build/deploy), bulut temelleri & serverless tanıtım | 🟡 |
| 45 | Güvenlik & Observability | Uygulama güvenliği (girdi doğrulama, secret, supply-chain), structured logging/metrics/tracing | 🟡 |

### FAZ J — Capstone

| # | Track | Modüller | Mod |
|---|-------|----------|-----|
| 46 | Uçtan Uca Üretim Projeleri | Domain seçmeli: (a) web app + DB + auth + Docker + CI/CD, (b) ML pipeline + serving + monitoring, (c) veri pipeline (ETL→ambar→analiz) | 🟡 |

**Sıralama ilkeleri:** Kolaydan zora, ön koşul zincirli. OOP (9) prosedürel düşünceden (1-8) sonra; decorator/veri modeli (11-12) fonksiyonlardan sonra; CS temelleri (15) erken ama veri yapıları oturunca; istatistik (19) ML'den (21+) önce; async (30-32) fonksiyon+OOP olgunluğundan çok sonra; 🟠 Pro Mod track'leri (23-24, 26-27, 31-46) yerel kurulum olgunluğu gerektirdiği için ileriye. Faz A-E "tarayıcı-ağırlıklı çekirdek"; Faz F-J "üretim/uzmanlık".

> **Not:** Bu harita adversarial senior-lens kritiğinden geçecek (workflow `wf_e6f79294-2dd`); kritik bulguları entegre edilince §6 son hâlini alır.

---

## 7. Ders Şablonu, Bileşenler & Repo Yapısı

### 7.1 Sabit pedagojik iskelet (her ders = tek `.mdx`)

```
1. 🎯 Hedef          → "Bu derste şunu yapabileceksin"
2. 🧠 Sezgi/Benzetme → günlük hayattan analoji (çocuğa anlatır gibi)
3. 📖 Kavram         → sade anlatım, terim (parantez içi açıklama)
4. ▶️  Canlı örnek    → <PyCell>
5. 🔬 Adım adım      → örneği parçalara böl
6. ⚠️  Sık hatalar    → <Callout uyarı>
7. ✏️  Alıştırma      → <Exercise> otomatik kontrollü + ipucu + çözüm
8. 📝 Özet           → madde madde
   (modül sonu)      → 🏗️ mini proje
```

### 7.2 MDX frontmatter (her ders)

```yaml
title: "Listeler"
track: 2
order: 1
mode: browser            # browser | promod
packages: [numpy]        # bu dersin loadPackage'leri
prerequisites: [01-temeller/degiskenler]
estimatedMinutes: 25
```

### 7.3 Bileşen kütüphanesi

`<PyCell>` (çalıştırılabilir), `<Exercise>` (auto-graded), `<Quiz>` (çoktan seçmeli), `<Callout type=benzetme|uyarı|ipucu>`, `<ProMod>` (yerel kurulum kutusu), `<PyConsole>` (REPL).

### 7.4 Repo yapısı

```
python-ogretici/
  astro.config.mjs                  # Starlight + i18n: tr
  src/content/docs/
    00-baslangic/ 01-temeller/ ...   # MDX dersler (track klasörleri)
  src/components/                    # PyCell, Exercise, Quiz, Callout, ProMod, PyConsole
  src/runtime/                       # py-worker.ts, grader.ts, errors-tr.ts, matplotlib-bridge.ts
  public/assets/pyodide/             # self-host, 314.0.0 pinli
  public/jupyterlite/                # build edilmiş, 0.7.6 pinli
  pro-mod/                           # uv kurulum scriptleri (track 15-17)
  scripts/                           # ders iskeleti üretici, test koşucu
  serve.mjs                          # COOP/COEP header'lı küçük yerel sunucu (çift tıkla başlat)
```

---

## 8. Auto-Grading Tasarımı (futurecoder deseni)

1. Öğrenci kodu **taze, izole namespace**'te çalıştırılır (`pyodide.globals.get('dict')()`) → öğrenci global state'i sızdıramaz, gizli testi göremez.
2. Gizli testler **ayrı namespace**'te koşar; öğrenci sembolleri (fonksiyon/sınıf) test namespace'ine enjekte edilir.
3. Sonuç: yalnızca `{passed: bool, hint: string}` döner (cevap/gizli test UI'a sızmaz).
4. Hata → `errors-tr` ile Türkçe ipucuna çevrilir.
5. **Güvenlik notu:** Client-side grading **öğrenme geri bildirimi için** uygundur; **notlandırma/sınav kritikse** gizli testler DevTools/network ile çıkarılabilir → o senaryoda sunucu tarafı yeniden doğrulama gerekir (v1 kapsamı: yalnızca formatif geri bildirim, bu yeterli).

---

## 9. Offline / PWA & Yerel Sunucu

- **Tamamen yerel paketli (internet hiç gerekmez):** Pyodide çekirdeği + seçili wheel'ler `public/assets/pyodide/` içinde **bundle ile gelir**. İlk açılıştan itibaren her yükleme **yerel dosyadan** yapılır — ağ çağrısı yok. ("Lazy-load" burada = sayfa açılışını hızlı tutmak için ağır wheel'i (scipy gibi) o ders gelene kadar **yerel bundle'dan** geç yükleme; asla internetten değil.)
- **vite-plugin-pwa** (Workbox): app shell + Pyodide çekirdeği + temel paketler **precache** (install anında). Ağır/seyrek wheel'ler `globPatterns` ile cache kapsamında, talep edildiğinde yerelden yüklenir.
- **Workbox tuzağı:** `maximumFileSizeToCacheInBytes` varsayılanı 2 MiB → wasm/wheel cache'e girmez. **30-50 MiB'a çıkar**, `globPatterns`'a `{wasm,whl,zip,data}` ekle.
- **Boyut yönetimi:** 410 MB full dist **asla** bundle edilmez. Sadece çekirdek (~12-15 MB açılmış) + müfredatın gerektirdiği wheel'ler (numpy ~2.75, pandas ~4, scipy ~13, sklearn ~4 MB). "Yükleniyor" göstergesi ile ilk yükleme maskelenecek.
- **Yerel sunucu (`serve.mjs`):** `file://` COOP/COEP header gönderemez (SharedArrayBuffer interrupt buffer için şart). Çift tıkla başlayan, doğru header'ları veren küçük statik sunucu paketlenir. (Alternatif: header yoksa `worker.terminate()` fallback'ı devreye girer.)

---

## 10. Pro Mod (uv) Tasarımı

- Her 🟠 ders, başında: **(a)** "neden tarayıcıda çalışmaz" (1 paragraf), **(b)** kopyala-çalıştır kurulum, **(c)** çalıştırma adımları içerir.
- Kurulum standardı: `uv venv` → `uv pip install <paketler>` → `uv run ...`. JupyterLab gerektiğinde `uv run --with jupyter jupyter lab`.
- Track bazlı hazır `pro-mod/<track>/` klasörleri: `pyproject.toml` + `README` + örnek proje iskeleti.

---

## 11. İçerik Üretim Hattı (ultracode workflows)

Dev müfredatı tractable kılan yöntem — her ders/track için:

```
1. Taslak yaz (sade TR, şablona uygun)      → author agent
2. Pedagojik inceleme (çocuğa anlatır gibi mi? terim parantezli mi?) → review agent
3. Gizli test + çözüm yaz (auto-grading)     → test-author agent
4. Doğrulama (kod Pyodide'de çalışıyor mu, test geçiyor mu) → verify agent
5. Kullanıcı onayı
```

İçeriği Claude (ultracode workflow'larıyla) üretir; kullanıcı her track'i onaylar.

---

## 12. Fazlama

### Faz 0 — Dikey Dilim (ilk teslim; tüm sistemi uçtan uca kanıtlar)

- [ ] Astro Starlight sitesi (TR i18n, Pagefind arama, dark mode, navigasyon)
- [ ] `PyRuntime` worker (Pyodide 314.0.0 self-host) + `matplotlib-bridge`
- [ ] `<PyCell>` (CodeMirror + Run + çıktı paneli)
- [ ] `<Exercise>` + `Grader` (izole namespace + gizli test) + `errors-tr` Türkçe hata
- [ ] İki katmanlı timeout (interrupt buffer + terminate fallback) + `serve.mjs`
- [ ] `ProgressStore` (IndexedDB) + gömülü JupyterLite pratik sayfası
- [ ] PWA offline (çekirdek + temel paketler)
- [ ] **İçerik: Track 1 (Başlangıç & Ortam) + Track 2 (Temeller) tam** (~8-12 ders)

**Faz 0 bitti sayılır:** Yeni başlayan biri, internetsiz, çift tıkla açıp Track 1-2'yi okuyabiliyor, canlı kod çalıştırıyor, alıştırmaları otomatik kontrol ediyor ve ilerlemesi kaydediliyor.

### Faz 1+ — Track-Track Doldurma

Her track kendi `spec → plan → build` döngüsünde, Faz 0 şablonuyla, içerik üretim hattıyla. Önerilen sıra: önce **Faz A çekirdeği tamamla** (Track 3-9), sonra **Faz B** dil derinliği (10-15), **Faz C** veri (16-20), **Faz D** ML (21-24), **Faz E** mühendislik (25-29); en son **🟠 Pro Mod fazları** F-J (30-46), çünkü yerel kurulum olgunluğu gerektirir. Capstone (46) en sonda.

---

## 13. Riskler ve Azaltma

| # | Risk | Etki | Azaltma |
|---|------|------|---------|
| 1 | İlk yükleme ağırlığı (çekirdek + scipy ~13 + pandas ~4 + sklearn ~4 MB = 25+ MB) — yerelden de olsa açma/parse süresi | İlk derste gecikme | Geç yükleme (yerel bundle'dan, ders gelene kadar), precache, sadece dersin paketini `loadPackage`, "yükleniyor" göstergesi, indexURL pinle |
| 2 | Client-side grading güvenliği + sonsuz döngü koruması kırılganlığı | Sınav manipülasyonu; worker kilitlenmesi | Notlandırma değil **formatif** kullanım (v1); timeout için interrupt buffer + terminate fallback; COOP/COEP `serve.mjs` |
| 3 | Sürüm/uyum kırılganlığı (Pyodide 314.x semver, JupyterLite↔kernel, uv breaking) | Build kırılması, lock mismatch | **Tüm sürümleri pinle**, self-host, `uv.lock`, JupyterLite 0.7.6 + uyumlu kernel |

---

## 14. 2026 Modern Standart Notları

| Konu | Karar | Sınır/Tuzak |
|------|-------|-------------|
| Python sürümü | Çekirdek 3.13/3.14; runtime Pyodide 3.14.2 | t-strings (PEP 750), free-threading, JIT → "ileri" modüle ayır; free-threading varsayılan build değil ("GIL kalktı" deme) |
| uv | Günlük iş akışı baştan **uv + ruff**; pip/venv sadece "altta ne oluyor" | "Altta ne var" (venv, sys.path, PyPI) kavramı zayıflamasın |
| ruff | Lint + format varsayılanı | mypy/pyright'ı **değiştirmez**, tamamlar |
| Tip ipuçları | PEP 604 `X | Y`, PEP 695 generics — standart, opsiyonel değil | OOP track'inde type annotation zaten var |
| Web | FastAPI öne (async + Pydantic + OpenAPI); Django tam uygulama senaryosu | Her ikisi Pro Mod |
| Veri | pandas varsayılan; polars "modern hızlı alternatif" olarak tanıtılır | polars Pyodide'de ön-derli değil (micropip dene) |

---

## 15. Kapsam Dışı (YAGNI — v1'de yok)

- Çok kullanıcılı/bulut senkronizasyon, hesap sistemi (tamamen lokal felsefesine aykırı).
- Sunucu-tarafı notlandırma (formatif geri bildirim yeterli).
- Mobil native uygulama (PWA responsive yeterli).
- İçerik CMS / admin paneli (içerik = git'teki MDX dosyaları).
- AI tutor/sohbet (sonraki faz fikri; v1 odağı dağıtılmaz).

---

## 16. Çözülen Kararlar (önceki açık sorular)

1. ✅ **Git, async/await, pytest, büyük veri/veri madenciliği** müfredata eklendi (Track 26, 30-32, 25, 39 + Faz D/F). Müfredat ayrıca senior-complete seviyeye genişletildi (§6).
2. ✅ **pandas birincil**, polars "modern hızlı alternatif" olarak tanıtılır (Track 18).
3. ✅ **git init + ilk commit yapıldı** (`94dd203`).

### Kalan (Faz 0 planına geçmeden teyit)

- Senior-lens kritiğinin (workflow `wf_e6f79294-2dd`) bulguları §6'ya entegre edilecek — sonra spec son hâlini alır ve kullanıcı onayına sunulur.
