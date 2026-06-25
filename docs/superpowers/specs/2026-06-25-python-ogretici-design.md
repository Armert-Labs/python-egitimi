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

## 6. Müfredat Haritası (sıfır → senior, ~48 track / 12 faz, çekirdek + 3 dal)

> **Kapsam kararı (kullanıcı direktifi):** Müfredat `zero.md` ile sınırlı değil. 11 domainde derin araştırma (177 modül, 1653 aday ders — tam liste: `curriculum-research-raw.md`) + adversarial senior-lens kritiği ile **bir senior/staff Python mühendisinin bilmesi gereken her şeyi** kapsayacak şekilde genişletildi. Aşağıdaki track'ler **modül** düzeyinde; her track'in detaylı dersleri kendi Faz planında (`writing-plans`) üretilir.

### 6.0 Öğrenme Yolu Modeli — Çekirdek + 3 Dal

48 track'in tamamını herkese dayatmak **boğulma riski**dir (backend öğrencisi ANOVA'da, ML öğrencisi SQLAlchemy session lifecycle'da boğulur). Bu yüzden müfredat **bir ortak çekirdek + 3 uzmanlık dalı** olarak yapılandırılır:

```
        ┌─ ÇEKİRDEK (herkes) ─ Faz A-B + temel veri/test/git/tasarım
        │
        ├─►  DAL 1: Backend & Üretim   → Faz F (concurrency/async) · G (web/API/DB) · I (DevOps) · J (system design)
        ├─►  DAL 2: Veri & ML          → Faz C (veri) · D (ML/MLOps) · deney disiplini · LLM/RAG
        └─►  DAL 3: Uygulama & Otomasyon → Faz H (GUI/scraping/CLI) + masaüstü/otomasyon projeleri

   (DAL 1 ayrıca Faz J: System Design & Resilience — senior→staff ayıracı)
```
Öğrenci çekirdeği bitirip bir dal seçer; dallar birbirinin derinliğini atlayabilir. Capstone (T46) seçilen dala göre.

> **Senior-completeness katmanı:** Aşağıdaki harita, adversarial senior-lens kritiğiyle (`curriculum-critique.md`) sertleştirildi. Kritik; eksik staff-kritik konuları (MRO/`super()` cooperative, `is`/mutability/kopya derinliği, mocking'de `patch`-where-used, deney disiplini: power/çoklu-karşılaştırma/A-B/Bayes, RAG değerlendirme, drift/feature-store, **System Design + resilience**, "ne zaman KULLANMAMALI" yargısı), sıralama hatalarını (Big-O & test çok geç) ve mode işaretleme hatalarını tespit etti. **Track numaraları kalıcı kimliktir; önerilen öğrenme sırası ayrı verilir** (aşağıda). Per-track senior eklemelerin tam listesi `curriculum-critique.md`'dedir ve Faz 1+ ders planlamasına girdidir.

🟢 = tarayıcıda canlı · 🟠 = Pro Mod (yerel `uv`) · 🟡 = karışık (track-içi bölünür)

### FAZ A — Çekirdek (🟢, mutlak sıfırdan sağlam Python'a)

| # | Track | Modüller | Mod |
|---|-------|----------|-----|
| 1 | Başlangıç & Ortam | Python nedir, kod nasıl çalışır, REPL, ilk program, uygulamayı kullanma | 🟢 |
| 2 | Temeller | Değişkenler, veri tipleri, aritmetik, string + metotları, f-string, input, tip dönüşümü, bool | 🟢 |
| 3 | Veri Yapıları | Liste + slicing, tuple, set, sözlük, nested, "hangi yapıyı seçmeli" (+ **Big-O sezgisi**: `list in` O(n) vs `set/dict` O(1)) | 🟢 |
| 3.5 | **Complexity Sezgisi (erken)** | Big-O temel sezgi, amortized cost (`list.append` O(1)), "ne zaman hangi yapı". _Önerilen sıra: T3↔T4 arası — derin algoritma T15'te._ | 🟢 |
| 4 | Kontrol Akışı | Karşılaştırma/mantık, if/elif/else, match-case (_temel: literal/capture; class pattern T13'te_), for, while, break/continue/pass, range/enumerate/zip | 🟢 |
| 5 | Fonksiyonlar | def/return, *args/**kwargs, scope (LEGB), lambda, first-class, recursion, docstring, **temel tip ipuçları (baştan)**, positional-only `/` & keyword-only `*` | 🟢 |
| 6 | Hata Yönetimi & Debug | Exception türleri, try/except/finally/else, raise, custom exception, **EAFP vs LBYL felsefesi**, pdb temel | 🟢 |
| 7 | Modüller, Paketler & Ortam | import, stdlib turu, kendi modülün, `__name__`/`__main__`, pip + **uv**, venv | 🟢 |
| 8 | Dosyalar & Veri Formatları | open/`with`, metin/CSV, JSON, pathlib, pickle (güvenlik) | 🟢 |
| 9 | OOP Temelleri ⭐ | class/object (mantık kavratma), `__init__`, encapsulation, inheritance, polymorphism, abstraction, dunder temel, dataclass, type hints giriş, **`is` vs `==` / mutability / aliasing girişi** | 🟢 |

### FAZ B — Orta: Dil & Ekosistem Derinliği (🟢)

| # | Track | Modüller | Mod |
|---|-------|----------|-----|
| 10 | Pythonic & Fonksiyonel | Comprehension'lar, map/filter/reduce, functools, itertools, generators/iterators, lazy evaluation | 🟢 |
| 11 | Decorators & Closures | Closure, parametreli decorator, class decorator, `functools.wraps` | 🟢 |
| 12 | Python Veri Modeli | Dunder protokolleri derin, **property → descriptor (bu sırayla)**, context managers/contextlib, **MRO / C3 / `super()` cooperative / `__init_subclass__`**, **`is`/`==`/interning/shallow-deep copy/savunmacı kopyalama (derin)**, `__getattr__` vs `__getattribute__`, `weakref`, **metaclass (farkındalık + "ne zaman KULLANMAMALI")** | 🟢 |
| 13 | İleri Tipleme & Modern Python | _Faz B (çekirdek):_ builtin generics, `\| None`, Protocol temel, TypedDict. _Expert (Faz E):_ overload/ParamSpec/**variance**/TypeVarTuple, `type:ignore` & gradual typing disiplini. 3.12–3.14 manzarası tek "modern Python" modülünde; pattern matching ileri (class pattern, dataclass sonrası) | 🟢 |
| 14 | Stdlib Ustalığı | collections, datetime/zoneinfo, re (regex), logging, enum, decimal/statistics, `operator`, argparse/click/typer (CLI), subprocess, config (tomllib) | 🟡 çoğu 🟢 · subprocess 🟠 |
| 15 | CS Temelleri: Algoritma & Veri Yapıları | (Big-O sezgisi T3.5'te verildi) derin: amortized/`bisect`/dizi=dynamic array, bağlı liste/stack/queue/hash, arama/sıralama/recursion, ağaç/graf (BFS/DFS/topolojik sort), two's complement & bitwise (flag/mask), IEEE-754 (`0.1+0.2`/`isclose`/Decimal), unicode/encoding | 🟡 algoritma 🟢 · gerçek socket/free-threading 🟠 |

### FAZ C — Veri & Veritabanı (çoğu 🟢)

| # | Track | Modüller | Mod |
|---|-------|----------|-----|
| 16 | SQL & İlişkisel Model | DB temel, SELECT→JOIN, window/CTE, index/query plan (+ partial/covering, index-only scan), keyset/cursor pagination, transaction/ACID, normalizasyon, Python+sqlite3 (DB-API) | 🟡 sqlite3 🟢 · PostgreSQL/EXPLAIN ANALYZE 🟠 |
| 17 | NumPy | ndarray, dtype, indexing, view/copy, broadcasting, vectorization, ufuncs, random/seed | 🟢 |
| 18 | pandas (+ polars) | Series/DataFrame, SettingWithCopy, **Copy-on-Write (pandas 3.0)**, **PyArrow backend**, temizleme, groupby, merge, reshape/pivot/multiindex, zaman serisi, performans; polars tanıtım | 🟡 pandas 🟢 · polars 🟠 |
| 19 | İstatistik & Olasılık | Veri okuryazarlığı, betimleyici, dağılımlar, olasılık → **CLT (ayrı modül)** → çıkarımsal (güven aralığı/bootstrap), hipotez testleri (t/ANOVA/ki-kare/p), korelasyon. _Çekirdek: betimleyici + temel hipotez; derin çıkarım DAL 2'de._ | 🟢 (statsmodels 🟡) |
| 19+ | **Deney Disiplini** (DAL 2) | **Güç analizi/örneklem planlama, çoklu karşılaştırma düzeltmesi (Bonferroni/FDR) + p-hacking, A/B & online deney (randomizasyon, guardrail, peeking, sequential, CUPED), Bayesçi çıkarım (prior/posterior/credible interval), nedensellik (confounder/DAG/diff-in-diff/Simpson)** | 🟢 |
| 20 | Görselleştirme & EDA | Matplotlib derin, seaborn, plotly tanıtım, sistematik EDA metodolojisi, veri seti hikayeleri | 🟢 |

### FAZ D — Makine Öğrenmesi (🟢 sklearn + 🟠 derin öğrenme)

| # | Track | Modüller | Mod |
|---|-------|----------|-----|
| 21 | ML Temelleri & Veri Hazırlama | Problemi çerçeveleme, leakage-free hazırlık, **sklearn pipeline/ColumnTransformer ÖNCE** → sonra feature engineering (encoding/scaling/selection/SMOTE _yalnız train fold_), CV temeli burada (target-encoding leakage için) | 🟢 (`n_jobs=1`) |
| 22 | Denetimli & Denetimsiz Öğrenme | Regresyon/sınıflandırma, metrikler/iş maliyeti, **threshold tuning** (0.5 sihirli değil), **olasılık kalibrasyonu** (Platt/isotonic), CV/hyperparameter + **nested CV**, bias-variance/overfitting/regularization, kümeleme/boyut indirgeme, **model yorumlama (SHAP/permutation)** | 🟢 |
| 23 | DL Temelleri & Klasik NLP/CV | PyTorch temelleri, klasik NLP (TF-IDF/BoW/n-gram), CV tanıtım, transformer sezgisi | 🟡 klasik NLP 🟢 · PyTorch/ağır model 🟠 |
| 48 | **LLM/RAG Mühendisliği** (DAL 2) | Embedding + cosine, mini-RAG, **chunking stratejileri, hybrid search (dense+BM25), reranking**, **RAG değerlendirme** (faithfulness, context precision/recall, LLM-as-judge, eval pipeline), prompt versiyonlama | 🟡 kavram/embedding 🟢 · gerçek vektör DB 🟠 |
| 24 | MLOps & Üretim | Model deployment/serving, deney takip/registry, **drift izleme (PSI/KS/Evidently + retraining tetikleyici)**, **feature store** (offline/online tutarlılık), **training-serving skew**, **LLMOps** (token/cost/latency/quality izleme), büyük veri & ölçekli ML | 🟡 metrik hesabı 🟢-kavram · serving/registry 🟠 |

### FAZ E — Yazılım Mühendisliği (senior pratikler)

| # | Track | Modüller | Mod |
|---|-------|----------|-----|
| 25 | Test Disiplini ⭐ | pytest temel, **fixture scope** (function/module/session), parametrize, **mocking: `patch`-where-used (defined değil)**, **fakes vs mocks vs stubs** (in-memory fake repo), **coverage'in yalanları** (line≠branch), test smells, TDD/property-based (hypothesis). _Önerilen sıra: T9 (OOP) hemen sonrası — TDD kültürü baştan._ | 🟢 (gerçek I/O mock'u 🟡) |
| 26 | Git & Sürüm Kontrolü | Senior iş akışı, branch stratejileri, rebase, PR akışı, conflict çözme | 🟡 |
| 27 | Modern Tooling & Paketleme | uv/ruff/mypy/pre-commit, src layout proje yapısı, PyPI'a yayınlama | 🟠 |
| 28 | Temiz Kod, Tasarım & Yargı | Clean Code/SOLID/refactoring, GoF desenleri (Python idiyomu), mimari desenler (katmanlı/domain modelleme), DI, **"NE ZAMAN KULLANMAMALI" yargısı** (metaclass/descriptor/decorator over-engineering; Pythonic > clever; "yapabilirim ≠ yapmalıyım") | 🟢 |
| 29 | Hata Ayıklama & Gözlemlenebilirlik | pdb/debugger metodolojisi, structured logging, profiling/darboğaz bulma | 🟡 |

### FAZ F — Eşzamanlılık & Performans (çoğu 🟠)

| # | Track | Modüller | Mod |
|---|-------|----------|-----|
| 30 | Eşzamanlılık Temelleri | Concurrency vs parallelism vs async, **GIL gerçeği**. _Async saf-mantığı (coroutine/await/event loop kavramı) Faz B'ye çekilebilir._ | 🟡 |
| 31 | threading / multiprocessing / concurrent.futures | Thread senkronizasyon, gerçek paralellik, yüksek-seviye API | 🟠 |
| 32 | async/await & asyncio | Event loop, structured concurrency (TaskGroup), async context/iterators, aiohttp/httpx/asyncpg, **function coloring / "her şeyi async yapma" antipattern**, **resilience: timeout budget/retry storm/backpressure** | 🟡 coroutine/gather/TaskGroup 🟢 · gerçek socket I/O 🟠 |
| 33 | Performans | Profiling (cProfile/line_profiler), Big-O, **vectorization (çekirdek)**; Cython/numba/PyPy/free-threading/JIT/subinterpreter = **farkındalık (1 ders)**, bellek | 🟡 |

### FAZ G — Web, API & Backend (🟠)

| # | Track | Modüller | Mod |
|---|-------|----------|-----|
| 34 | HTTP & REST Tasarımı | Protokolü gerçekten anlamak, REST olgunluğu, **keyset/cursor pagination**, Pydantic v2 ile doğrulama/modelleme | 🟡 Pydantic/REST mantığı 🟢 · canlı sunucu 🟠 |
| 35 | FastAPI Derin | Async, dependency injection, auth/JWT, **authorization derinliği (policy/OPA, multi-tenancy)**, OpenAPI, test | 🟠 |
| 36 | Flask & Django/DRF | Mikro-framework felsefesi; Django MVT/ORM/admin/DRF | 🟠 |
| 37 | Veri Katmanı (ORM) | SQLAlchemy 2.0 (Core+ORM, Unit of Work), **connection pool sizing matematiği** (pool×worker×replica), Alembic migration, **zero-downtime expand-contract (CI/CD ile)** | 🟠 |
| 38 | İleri Backend | GraphQL/WebSocket, caching/Redis/rate limiting, Celery background jobs, **outbox pattern / transactional messaging**, **saga / distributed transaction**, **idempotency'nin DB seviyesinde** (unique+upsert), web güvenliği (OWASP) | 🟠 |
| 39 | NoSQL & Veri Mühendisliği (DAL 2 ops.) | Redis/MongoDB; _çekirdek:_ ölçek-kararı (pandas→DuckDB→Spark); _opsiyonel DE:_ veri ambarı/star schema/SCD2, ETL (idempotency), Airflow/dbt, Dask/PySpark, veri madenciliği | 🟠 |

### FAZ H — Uygulama Alanları (🟠)

| # | Track | Modüller | Mod |
|---|-------|----------|-----|
| 40 | Masaüstü GUI | Olay güdümlü programlama, Tkinter (sıfır→üretim), PyQt5/PySide6 (signals, Model/View), PyInstaller paketleme | 🟠 |
| 41 | Otomasyon, Scraping & CLI | requests/httpx, BeautifulSoup, Selenium/Playwright, Scrapy, scraping etiği, CLI araçları (rich), schedule, openpyxl/PDF | 🟠 |

### FAZ I — Üretim & DevOps (🟠)

| # | Track | Modüller | Mod |
|---|-------|----------|-----|
| 42 | Linux/Shell & Ortam | Üretim ortamının dili, 12-factor app, secret/config yönetimi + **secret rotation & runtime injection** (Vault/SOPS) | 🟠 |
| 43 | Docker | Image/container/compose, multi-stage build, image güvenliği/optimizasyon, **resource limits/cgroup/OOMKilled (Python'un container belleği görüşü)** | 🟠 |
| 44 | CI/CD, Container Orkestrasyon & Bulut | GitHub Actions (otomatik test/build/deploy), **Kubernetes gerçek operasyon** (Deployment/Service/probe/HPA/resource limit/OOMKilled), bulut temelleri & serverless tanıtım, **API gateway/reverse proxy** (nginx/Envoy: L7, upstream timeout, connection draining) | 🟡 |
| 45 | Güvenlik & Observability | Uygulama güvenliği (girdi doğrulama, secret, supply-chain), structured logging/metrics/tracing, **SLI/SLO/SLA + error budget**, **alerting stratejisi** (symptom vs cause, alert fatigue, on-call/runbook) | 🟡 |

### FAZ J — Sistem Tasarımı & Güvenilirlik (DAL 1, senior→staff ayıracı)

| # | Track | Modüller | Mod |
|---|-------|----------|-----|
| 47 | **System Design & Resilience** | Load balancing, **CAP & consistency modelleri**, partitioning/sharding, CDN, queue-based load leveling; **resilience patterns**: circuit breaker, bulkhead, timeout budget, retry storm/thundering herd, backpressure/load shedding; kapasite & ölçek tahmini | 🟢 kavramsal (diyagram/hesap) |

### FAZ K — Capstone

| # | Track | Modüller | Mod |
|---|-------|----------|-----|
| 46 | Uçtan Uca Üretim Projeleri | **Seçilen dala göre:** (DAL 1) web app + DB + auth + Docker + CI/CD + SLO, (DAL 2) ML pipeline + serving + drift monitoring + eval, (DAL 3) masaüstü/otomasyon + dağıtım | 🟡 |

**Sıralama ilkeleri (kritikten sonra):** Track numaraları kalıcı kimlik; **önerilen öğrenme sırası** şu düzeltmeleri içerir: (1) **Big-O sezgisi erken** (T3.5, veri-yapısı kararından önce); (2) **Test (T25) OOP'tan (T9) hemen sonra** — TDD kültürü baştan otursun; (3) temel **tip ipuçları T5'ten** itibaren, derin tipleme T13/expert'e; (4) **CLT ayrı, hipotezden önce** (T19); (5) **CV temeli T21'de** (target-encoding leakage için); (6) async saf-mantığı Faz B'ye çekilebilir, gerçek I/O Pro Mod. OOP (9) prosedürelden (1-8) sonra; veri modeli (12) fonksiyonlardan sonra; istatistik (19) ML'den (21+) önce. 🟠 Pro Mod track'leri yerel kurulum olgunluğu gerektirdiği için ileriye. **Çekirdek (Faz A-B + temel veri/test/git/tasarım) herkese; Faz C-L dallara göre** (§6.0).

> **Tekrar/dedup notu:** Spiral tekrarlar bilinçli ama her tekrar "bu sefer hangi yeni katman" diye işaretlenir; bir otoriter track + diğerlerinden referans (GIL: T15/T30/T33; async: T32 otorite; profiling: T29/T33; exception/contextlib: T6/T12). Dedup, capstone öncesi yapılır.

> **Senior-completeness:** §6 artık adversarial senior-lens kritiğiyle (`curriculum-critique.md`) sertleştirildi. Per-track tüm senior eklemeler (A/B/C/D/E listeleri) o dosyada; Faz 1+ ders planlamasına doğrudan girdi.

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
  pro-mod/                           # uv kurulum scriptleri (🟠 track'ler: web/GUI/scraping/devops/ML)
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

Her track kendi `spec → plan → build` döngüsünde, Faz 0 şablonuyla, içerik üretim hattıyla. Önerilen sıra: önce **çekirdek** — Faz A (T3-9) + Faz B dil derinliği (T10-15) + Faz E'nin erken parçaları (Test T25 OOP sonrası, Git T26, Tasarım T28); sonra **dallar paralel** — DAL 2 veri/ML (Faz C-D + deney disiplini + T48), DAL 1 backend/üretim (Faz F-G-I-J), DAL 3 uygulama (Faz H). En son **Faz K capstone** (T46, seçilen dala göre). 🟠 Pro Mod track'leri yerel kurulum olgunluğu gerektirdiği için ilgili dalın ileri kısmında.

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

4. ✅ **Senior-lens adversarial kritiği** tamamlandı ve §6'ya entegre edildi (`curriculum-critique.md`): çekirdek+3 dal modeli, Big-O & test öne çekme, MRO/`super()`/`is`-mutability/metaclass/yargı modülleri, deney disiplini (power/çoklu-karşılaştırma/A-B/Bayes/nedensellik), LLM/RAG track'i (T48) + RAG eval, MLOps genişletme (drift/feature-store/LLMOps), **System Design & Resilience fazı (T47)**, mode işaretleme düzeltmeleri.

### Kalan

- Spec son hâlinde; **kullanıcı gözden geçirmesi** → onay → Faz 0 uygulama planı (`writing-plans`).
