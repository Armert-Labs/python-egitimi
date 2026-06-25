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

## 6. Müfredat Haritası (sıfır → zirve, 18 track)

🟢 = tarayıcıda canlı · 🟠 = Pro Mod

| # | Track | İçerik | Mod |
|---|-------|--------|-----|
| 0 | Başlangıç | Python nedir, kod nasıl çalışır, ilk program, uygulamayı kullanma | 🟢 |
| 1 | Temeller | Değişkenler, veri tipleri, aritmetik, string + metotları, f-string, tip dönüşümü | 🟢 |
| 2 | Veri Yapıları | Liste + slicing, tuple, set, sözlük, farkları (kavramsal), nested yapılar | 🟢 |
| 3 | Kontrol Akışı | Karşılaştırma/mantık, if-elif-else (+match-case), for, while, break/continue/pass, enumerate/zip | 🟢 |
| 4 | Fonksiyonlar | def/return, *args/**kwargs, scope, lambda, map/filter, comprehension, recursive, higher-order, iterator/generator, **decorator**, pratik projeler | 🟢 |
| 5 | Hata & Debug | Hata türleri, try/except/finally/else, raise, debugging | 🟢 |
| 6 | Modüller & Ortam | import, standart kütüphane, kendi modülün, `__name__`/`__main__`, pip + **uv**, venv | 🟢 |
| 7 | Dosyalar & Veri | Dosya oku/yaz, `with`, CSV, JSON modülü | 🟢 |
| 8 | **OOP** ⭐ | class/object (mantık kavratma), `__init__`, encapsulation, inheritance, polymorphism, abstraction, dunder metotlar, dataclass, type annotation, OOP projesi | 🟢 |
| 9 | SQL & Veritabanı | DB/SQL nedir, tablo, INSERT/SELECT/UPDATE/DELETE, aggregate, Python+sqlite3, görüntüleme araçları | 🟢 |
| 10 | NumPy & Pandas | array, vektörel işlem, Series/DataFrame, okuma, filtreleme/gruplama, eksik değer, ilk bakış | 🟢 |
| 11 | İstatistik & Veri Okuryazarlığı | Popülasyon/örneklem, değişken/ölçek türleri, merkezi eğilim, dağılım ölçüleri, çarpıklık/basıklık, olasılık, dağılım fonk., hipotez testleri | 🟢 |
| 12 | Görselleştirme | Matplotlib→ustalaşma, Seaborn, bar/histogram/box/violin/scatter/korelasyon/heatmap/çizgi/zaman serisi + çaprazlamalar | 🟢 |
| 13 | Ön İşleme & Feature Eng. | Temizleme, eksik/aykırı değer, encoding, scaling, resampling/SMOTE, feature engineering | 🟢 |
| 14 | Makine Öğrenmesi | ML nedir, train/test, regresyon, sınıflandırma, kümeleme, model değerlendirme/overfitting, uçtan uca proje | 🟢 (`n_jobs=1`) |
| 15 | Masaüstü GUI | Tkinter (sıfır→ileri), PyQt5 | 🟠 |
| 16 | Web Geliştirme | HTTP, Flask, FastAPI, ORM (SQLAlchemy), Django | 🟠 |
| 17 | Scraping & Otomasyon | requests+BeautifulSoup, Selenium, Scrapy | 🟠 |
| 18 | Capstone Projeler | Domain seçmeli büyük bitirme projeleri | 🟢/🟠 |

**Sıralama gerekçeleri:** OOP (8) prosedürel düşünce (1-7) oturduktan sonra; decorator'lar fonksiyonların (4) doğal devamı; istatistik (11) görselleştirmeden (12) önce ("neden" anlaşılsın); Pro Mod track'leri (15-17) en sona (OOP+dosya+HTTP temeli + yerel kurulum olgunluğu ister).

> **Açık konular (kullanıcı onayına / sonraki fazlara):** Git temelleri, async/await, test yazma (pytest), büyük veri analitiği & veri madenciliği için ayrı track. Bunlar v1 kapsamına alınmadı; spec onayında eklenebilir.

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
- [ ] **İçerik: Track 0 (Başlangıç) + Track 1 (Temeller) tam** (~8-12 ders)

**Faz 0 bitti sayılır:** Yeni başlayan biri, internetsiz, çift tıkla açıp Track 0-1'i okuyabiliyor, canlı kod çalıştırıyor, alıştırmaları otomatik kontrol ediyor ve ilerlemesi kaydediliyor.

### Faz 1+ — Track-Track Doldurma

Her track kendi `spec → plan → build` döngüsünde, Faz 0 şablonuyla, içerik üretim hattıyla. Önerilen sıra: 2→3→4→5→6→7→8 (çekirdek), sonra 9 (SQL), sonra 10-14 (veri bilimi/ML), en son 15-17 (Pro Mod) + 18 (capstone).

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

## 16. Açık Sorular (kullanıcı onayı gereken)

1. Müfredata Git / async / pytest / büyük-veri track'leri eklensin mi (v1 mi, sonraki faz mı)?
2. pandas mı polars mı birincil? (Öneri: pandas birincil, polars tanıtım.)
3. Proje git ile versiyonlansın mı? (Şu an git repo değil — `git init` + ilk commit önerilir.)
