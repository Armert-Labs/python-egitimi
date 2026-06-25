# Müfredat — Adversarial Senior-Lens Kritiği (workflow wf_e6f79294-2dd)

_3 farklı senior bakış açısı (core/CS/idiyom · data/ML · backend/prod) ham araştırmaya karşı 46-track müfredatı eleştirdi. Bu dosya Faz 1+ ders planlamasında track-bazlı senior-completeness referansıdır._

## Konsolide Eksiklik & Düzeltme Listesi (sentez)

Tüm track/faz yapısını teyit ettim. Üç eleştiri de aynı 46-track haritasına atıf yapıyor ve track ID'leri tutarlı. Şimdi üçünü tek önceliklendirilmiş, tekrarsız listede birleştiriyorum.

---

# EKSİKLİK & DÜZELTME LİSTESİ (3 senior-lens kritiğinin birleşimi)

Kaynak: `/Users/armert/Desktop/PythonOgretici/docs/superpowers/specs/2026-06-25-python-ogretici-design.md` §6 (46 track / 10 faz) · ham araştırma: `/Users/armert/Desktop/PythonOgretici/docs/superpowers/specs/curriculum-research-raw.md`

Severity: **[K]** kritik · **[Ö]** önemli · **[İ]** iyi-olur. Mod: 🟢 browser · 🟠 Pro Mod · 🟡 karma.

---

## (A) KRİTİK EKLEMELER — track/modül + nereye

### A1. Dil ustalığı & veri modeli
| # | Eklenecek modül | Nereye | Neden |
|---|---|---|---|
| A1.1 **[K]** | **Kimlik/mutability/kopya** ayrı modül: `is` vs `==`, aliasing, int/string interning, shallow/deep copy, savunmacı kopyalama | T9 sonu (giriş) + T12 (derin) | Production'ın en sinsi bug sınıfı (paylaşılan mutable state). Şu an T12'de yalnızca ima ediliyor. |
| A1.2 **[K]** | **MRO / C3 linearization / `super()` cooperative doğası / `__init_subclass__`** | T12 (veya T9 ileri) | `super()` "parent çağırır" değil "MRO'da sonrakini çağırır"; diamond, mixin, kırık `__init__` zinciri. Hiç adı geçmiyor. |
| A1.3 **[K]** | **"NE ZAMAN KULLANMAMALI" yargı modülü**: metaclass/descriptor/decorator over-engineering, Pythonic > clever, "yapabilirim ≠ yapmalıyım" | T12 sonu veya T28 | Senior↔staff ayıracı. Ham araştırmada ayrı kapanış modülü; konsolidede tamamen kayıp. |

### A2. Test disiplini (T25)
| # | Eklenecek modül | Nereye | Neden |
|---|---|---|---|
| A2.1 **[K]** | **`patch`'i doğru yere uygulama** ("where it is used, not where defined") | T25 | Mocking'in 1 numaralı junior hatası; öğretmeyen mocking dersi zararlı. |

### A3. İstatistik & deney disiplini (T19)
| # | Eklenecek modül | Nereye | Neden |
|---|---|---|---|
| A3.1 **[K]** | **Güç analizi / a priori örneklem büyüklüğü planlama** | T19 | Testi başlatmadan n hesaplanır; "power" tek kelime bile yok. |
| A3.2 **[K]** | **Çoklu karşılaştırma düzeltmesi** (Bonferroni/FDR/Benjamini-Hochberg) + p-hacking | T19 | Senior etiği; ham'da ayrı track, konsolidede düşmüş. |
| A3.3 **[K]** | **A/B test / online deney metodolojisi**: randomizasyon, guardrail metrikler, peeking, sequential testing, novelty, CUPED | T19 (veya T24) | ML/DS senior ilanlarının çekirdeği; sadece "A/B test verisi" mini-projesi var, disiplin yok. |
| A3.4 **[K]** | **Bayesçi çıkarım**: prior/posterior, credible interval, Bayes faktörü | T19 ek faz | 2026 A/B testte standart; tamamen frequentist kalmış. |

### A4. Modern AI — LLM/RAG (T23)
| # | Eklenecek modül | Nereye | Neden |
|---|---|---|---|
| A4.1 **[K]** | **RAG değerlendirme**: faithfulness, context precision/recall, LLM-as-judge, eval pipeline | T23 (LLM/RAG dalı) | "RAG'de en çok atlanan: nasıl ölçülür"; ölçemeyen senior hallüsinasyonlu sistem teslim eder. |
| A4.2 **[K]** | **RAG ileri**: chunking stratejileri, hybrid search (dense+BM25), reranking | T23 | "Gerçek darboğaz retrieval; reranking en yüksek ROI"; tek satıra sıkışmış. |

### A5. MLOps (T24)
| # | Eklenecek modül | Nereye | Neden |
|---|---|---|---|
| A5.1 **[K]** | **Data/concept drift izleme**: PSI, KS testi, Evidently + retraining tetikleyicileri | T24 | "monitoring/drift" tek kelime; en pahalı production hatası. |

### A6. Sistem tasarımı & güvenilirlik (en büyük staff boşluğu)
| # | Eklenecek modül | Nereye | Neden |
|---|---|---|---|
| A6.1 **[K]** | **Ayrı System Design fazı/track'i**: load balancing, CAP, consistency models, partitioning/sharding, CDN, queue-based load leveling | Yeni faz (T46 öncesi) | Senior→Staff geçişinin tek en önemli mülakat ekseni; parça parça dağılmış, bütünleşik değil. |
| A6.2 **[K]** | **Resilience patterns**: circuit breaker, bulkhead, timeout budget, retry storm/thundering herd, backpressure/load shedding | T32/T38 | Cascading failure'ın ana sebebi; async'te yalnızca "retry/backoff" var. |
| A6.3 **[K]** | **Outbox pattern / transactional messaging** (dual-write problemi) | T38/T39 | Distributed systems'in #1 veri-bütünlüğü tuzağı; hiç yok. |
| A6.4 **[K]** | **Connection pool tükenmesi / pool sizing matematiği** (pool_size × worker × replica) | T37 | "async endpoint blocking" kadar yaygın production çökmesi. |
| A6.5 **[K]** | **SLI/SLO/SLA + error budget** | T45 | Staff reliability dilinin temeli; "golden signals" var ama hata bütçesi yok. |
| A6.6 **[K]** | **Kubernetes gerçek operasyon** (Deployment/Service/probe/HPA/resource limit/OOMKilled) — "genel bakış"tan çıkar | T44 | 2026 staff backend'i K8s manifest/probe okumayı bilmek zorunda. |

---

## (B) ÖNEMLİ EKLEMELER

### B1. Dil ustalığı / data model
| # | Modül | Nereye |
|---|---|---|
| B1.1 **[Ö]** | **Metaclass & class metaprogramming** (`type()` 3-arg, `__prepare__`, `__new__`/`__init__` sırası, ABCMeta/enum/ORM temeli) + **ne zaman KULLANMAMALI** | T12 sonu (expert alt-modül, kavramsal farkındalık ağırlıklı) |
| B1.2 **[Ö]** | **`__getattr__` vs `__getattribute__`** / dinamik attribute (lazy/proxy/ORM) | T12 |
| B1.3 **[Ö]** | **EAFP vs LBYL felsefesi** (race-condition'da EAFP üstünlüğü) | T6 |
| B1.4 **[Ö]** | **`weakref` / WeakValueDictionary** (cache bellek sızıntısı, `lru_cache` instance-method tuzağı) | T12 veya T33 |

### B2. CS temelleri (T15)
| # | Modül | Nereye |
|---|---|---|
| B2.1 **[Ö]** | **`bisect` / `bisect.insort`** — sıralı veride O(log n) | T15 |
| B2.2 **[Ö]** | **Amortized complexity** (`list.append` O(1), over-allocation, list=dynamic array) | T15 |
| B2.3 **[Ö]** | **Two's complement / bitwise gerçek kullanım** (flag/mask/permission) + IEEE-754 derinliği (`0.1+0.2`, `math.isclose`, Decimal kararı) | T15 |

### B3. Test (T25)
| # | Modül | Nereye |
|---|---|---|
| B3.1 **[Ö]** | **Fakes vs Mocks vs Stubs** ayrımı + in-memory fake repo tercihi (aşırı-mocklama anti-pattern) | T25 |
| B3.2 **[Ö]** | **Coverage'in yalanları** (%100 line ≠ branch ≠ hatasız; gate olarak branch coverage) | T25 |
| B3.3 **[Ö]** | **Fixture scope** (function/module/session) maliyet-izolasyon dengesi | T25 |

### B4. Tipleme (T13)
| # | Modül | Nereye |
|---|---|---|
| B4.1 **[Ö]** | **Variance** (covariant/contravariant/invariant) + bound/constrained TypeVar | T13 (expert seviyeye, bkz. E1) |
| B4.2 **[Ö]** | **`type:ignore` disiplini / `Any` kaçış kapıları / gradual (kademeli) typing stratejisi** | T13 |

### B5. pandas/NumPy derinliği
| # | Modül | Nereye |
|---|---|---|
| B5.1 **[Ö]** | **PyArrow backend** (`dtype_backend='pyarrow'`, nullable/string) | T18 |
| B5.2 **[Ö]** | **Copy-on-Write** (pandas 3.0 varsayılanı — paradigma değişimi) | T18 |

### B6. ML metodolojisi (T22)
| # | Modül | Nereye |
|---|---|---|
| B6.1 **[Ö]** | **Olasılık kalibrasyonu** (Platt/isotonic, reliability diagram) | T22 |
| B6.2 **[Ö]** | **Threshold tuning** (predict_proba + iş kuralı; 0.5 sihirli değil) | T22 |
| B6.3 **[Ö]** | **Model yorumlanabilirliği**: SHAP / permutation importance / partial dependence | T22 veya T23 |
| B6.4 **[Ö]** | **Nested cross-validation** (hiperparametre seçiminin iyimser yanlılığı) | T22 |

### B7. MLOps & nedensellik
| # | Modül | Nereye |
|---|---|---|
| B7.1 **[Ö]** | **Nedensellik (causal inference)**: confounder, DAG, treatment effect, diff-in-diff, Simpson paradoksunun tedavisi | Yeni alt-track (T19/T21 arası) |
| B7.2 **[Ö]** | **LLM gözlemlenebilirliği (LLMOps)**: token/cost/latency/quality izleme, prompt versiyonlama, eval pipeline | T24 |
| B7.3 **[Ö]** | **Feature store** (offline/online tutarlılık, training-serving aynı feature) | T24 |
| B7.4 **[Ö]** | **Training-serving skew** + ONNX serialization tuzakları | T24 |

### B8. Web / DB / observability / DevOps / güvenlik
| # | Modül | Nereye |
|---|---|---|
| B8.1 **[Ö]** | **API Gateway / reverse proxy derinliği** (nginx/Envoy/Traefik: L7 routing, upstream timeout, connection draining, request buffering) | T38 veya T44 |
| B8.2 **[Ö]** | **Cursor/keyset pagination** + deep pagination & index etkileşimi (offset'in DB seek'te çöküşü) | T34/T16 |
| B8.3 **[Ö]** | **Partial/covering index, index-only scan** (ham'da var, "index/query plan"e sıkışmış) | T16 |
| B8.4 **[Ö]** | **Idempotency'nin DB seviyesinde uygulanması** (unique constraint + upsert; API key'i DB enforcement'a bağla) | T16/T38 |
| B8.5 **[Ö]** | **Saga / distributed transaction** (2PC alternatifleri, transaction sınırı) | T38 |
| B8.6 **[Ö]** | **Zero-downtime DB migration (expand-contract) PRATİĞİ** — CI/CD deploy akışıyla bağla | T37 |
| B8.7 **[Ö]** | **Container resource limits / cgroup / OOMKilled / Python'un container memory görüşü** | T43 |
| B8.8 **[Ö]** | **Secret rotation + runtime injection** (somut akış: Vault/SOPS; "tanıtım" yetersiz) | T42/T45 |
| B8.9 **[Ö]** | **Alerting stratejisi**: symptom-based vs cause-based, alert fatigue, on-call/runbook | T45 |
| B8.10 **[Ö]** | **Authorization derinliği**: policy engine (OPA), multi-tenancy/tenant izolasyonu | T35/T38 |

---

## (C) SIRALAMA / ÖN-KOŞUL DÜZELTMELERİ

| # | Düzeltme | Severity |
|---|---|---|
| C1 | **Big-O'yu öne çek**: temel complexity sezgisi T3↔T4 arasına (en geç T10 öncesine). Şu an T15 (Faz B sonu) çok geç → T3 veri yapısı ve T10 comprehension kararları complexity'siz/ezbere veriliyor. | **[K]** |
| C2 | **Test'i (T25) öne çek**: T9 (OOP) hemen sonrasına. Şu an öğrenci ~24 track test'siz kod yazıp sonra "şimdi test öğren" diyor → TDD kültürünü öldürüyor. (Saf-Python pytest 🟢; gerçek I/O mock'u Pro Mod notuyla.) | **[K]** |
| C3 | **Temel fonksiyon annotation'ı T5'e çek**: T5 (fonksiyon) ve T10 (fonksiyonel) tip-hint'siz öğretiliyor; modern kod baştan tip-hinted düşünmeli (derin tipleme T13'te kalsın). | **[Ö]** |
| C4 | **Property → descriptor sırasını netleştir** (T12): önce property, sınırı görülünce descriptor. Aksi halde descriptor motivasyonsuz. | **[Ö]** |
| C5 | **T12'de property/classmethod = descriptor** kavrayışını ORM (T37) öncesi sağlam ver; descriptor şu an T12'de tek satır. | **[Ö]** |
| C6 | **Olasılık + CLT'yi hipotez testinden AYIR** (T19 içi faz): CLT, güven aralığı/t-test'in ön koşulu; aynı modülde olunca ezber kalıyor. Ham'da ayrı track'ler. | **[K]** |
| C7 | **Target encoding leakage ↔ CV bağımlılığını çöz** (T21<T22 çelişkisi): ya CV temeli T21'e taşı, ya leakage-free target encoding'i T22'ye ertele. | **[K]** |
| C8 | **T21 içi sıra**: pipeline/ColumnTransformer mantığını encoding/SMOTE'tan ÖNCE ver; sonra "neden pipeline içine" (SMOTE/encoding yalnızca train fold) anlam kazanır. | **[Ö]** |
| C9 | **T4 match-case'i sınırla**: dataclass/destructuring tanışmadan yalnızca literal/capture pattern'le tut; class pattern (`__match_args__`) T13'e (dataclass T9 sonrası) bırak — açıkça belirt. | **[Ö]** |
| C10 | **Anscombe (T20) ↔ korelasyon (T19) yakınlaştır**: korelasyonu görselleştirmenin neden şart olduğu kopuk; birlikte sun veya ileri-referans ver. | **[İ]** |
| C11 | **Async saf-mantığı (coroutine/await/event loop kavramı) Faz B'ye çek** (bkz. D2); thread/process Pro Mod kalsın. Async öğretimi gereksiz yere pro-mod'a hapsedilmiş. | **[Ö]** |
| C12 | **Tekrar/dedup**: T34-35 async, T32'ye REFERANS versin (yeniden anlatma). Her spiral tekrar "bu sefer hangi yeni katman" notuyla işaretlensin (GIL: T15/T30/T33/T34; profiling: T29/T33; exception/contextlib: T6/T12). | **[Ö]** |
| C13 | **`function coloring` / "her şeyi async yapma" antipattern'i** ekle (şu an hiçbir async track'inde net değil). | **[Ö]** |

---

## (D) BROWSER / PRO-MOD İŞARETLEME DÜZELTMELERİ

Pyodide gerçeği: tek-thread, gerçek subprocess/socket/GUI/thread yok, ~2GB bellek, ağır native ML yok. **Genel ilke: tek bayrak yerine track-içi karma (🟡) işaretleme.**

| # | Track | Mevcut | Doğrusu | Gerekçe |
|---|---|---|---|---|
| D1 **[K]** | **T18 (pandas + polars)** | 🟢 | pandas 🟢, **polars çalıştırma 🟠** | Polars Pyodide'de ön-derli değil; iki kritik de hemfikir. |
| D2 **[K]** | **T32 (asyncio)** | 🟠 (tümü) | **coroutine/gather/TaskGroup/event-loop 🟢**, asyncpg/gerçek-socket I/O 🟠 | Pyodide tek-thread cooperative; asyncio event loop çalışır. Tümünü 🟠 yapmak fazla kötümser. |
| D3 **[K]** | **T14 (subprocess)** | 🟢/🟡 | **subprocess 🟠** | Gerçek process spawn Pyodide'de çalışmaz. |
| D4 **[K]** | **T23 (DL & Modern AI)** | 🟠 (tümü) | **klasik NLP (TF-IDF/BoW/n-gram/sklearn) 🟢; embedding API + cosine + mini-RAG 🟢/🟡; PyTorch/HF ağır model + gerçek vektör DB 🟠** | Aşırı geniş işaretleme öğretilebilir parçaları gizliyor. |
| D5 **[Ö]** | **T41 (Scraping)** | 🟠 (tümü) | **BeautifulSoup HTML parse 🟢; requests/httpx canlı istek CORS-kısıtlı 🟡; Selenium/Scrapy/gerçek socket 🟠** | Track-içi ayrım yapılmamış. |
| D6 **[Ö]** | **T34 (HTTP/REST/Pydantic)** | 🟡/🟠 | **Pydantic v2 + saf REST/protokol mantığı 🟢; canlı dış API + gerçek sunucu 🟠** | Pydantic browser'da çalışır; T36'daki "tamamı 🟠" fazla katı. |
| D7 **[Ö]** | **T16 (SQL)** | 🟢 | **sqlite3 in-memory 🟢; kalıcı DB/PostgreSQL/EXPLAIN ANALYZE 🟠** → 🟡 | Karma olmalı. |
| D8 **[Ö]** | **T19 (İstatistik)** | 🟢 | **scipy.stats 🟢; statsmodels (ANOVA/Tukey) micropip belirsiz 🟡** | statsmodels her zaman ön-derli değil; not düş. |
| D9 **[Ö]** | **T24 (MLOps)** | 🟠 (tümü) | **serving/registry/Docker 🟠; drift metrik hesabı (PSI/KS saf-Python) + MLflow API kavramı 🟢-kavram** | Öğretilebilir hesap parçaları gizlenmiş. |
| D10 **[İ]** | **T15 / T13 / T33 (free-threading/sub-interpreter/JIT)** | 🟢 | **saf CPython davranışı 🟢; free-threading/3.13t/sub-interpreter/JIT 🟠** | Ayrım belirsiz; not düş. |
| D11 **[İ]** | **T15 / socket** | 🟢 | **algoritma 🟢; gerçek TCP/IP socket 🟠** | Pyodide gerçek socket açamaz. |
| D12 **[İ]** | **T21 (SMOTE / imbalanced-learn)** | 🟢 | 🟢 ama **doğrulanmalı** (micropip) | Garanti değil; test edilmeli. |

---

## (E) YAGNI / ÇIKARILACAK / ERTELENECEK

| # | Madde | Aksiyon | Severity |
|---|---|---|---|
| E1 **[K]** | **T13 erken & aşırı yüklü** (Faz B'de overload/ParamSpec/variance/TypeVarTuple/Unpack/PEP 695-696/t-strings) | Faz B'de SADECE: builtin generics, `\| None`, Protocol temel, TypedDict. overload/ParamSpec/variance/TypeVarTuple → **expert/Faz E** (mypy tooling ile, gerçek kütüphane yazarken). | **[K]** |
| E2 **[K]** | **Track'leri "yol"a dallandır** (core path + backend / data-ML / app uzmanlık dalları). 46 track'i herkese dayatmak en büyük boğulma riski; backend öğrencisi ANOVA'da, ML öğrencisi SQLAlchemy session lifecycle'da boğuluyor. | T46 capstone üç yolu zaten varsayıyor → core path + dallar olarak resmileştir; dallar birbirinin derinliğini atlayabilsin. | **[K]** |
| E3 **[K]** | **T23 tek track'e CV+NLP+Transformer+LLM+RAG sıkışmış** (ham'da 5+ track) | En az 2'ye böl: (a) DL temelleri + CV/NLP, (b) **LLM/RAG mühendisliği** ayrı track (A4 derinliği buraya). | **[K]** |
| E4 **[Ö]** | **T39 tek track'e NoSQL+warehouse+ETL+Airflow+dbt+DuckDB+Dask+PySpark+star schema+SCD2+veri madenciliği** (ham'da ~8 modül) | Çekirdek: ölçek-kararı (pandas→DuckDB→Spark). SCD2/Kimball/Airflow/dbt → **opsiyonel DE dalı**. | **[Ö]** |
| E5 **[Ö]** | **T33'te vectorization+Cython+numba+PyPy+free-threading+JIT+subinterpreter bir arada** (5 ayrı uzmanlık) | "vectorization (yaygın)" çekirdek; "native compilation (nadir)" ayır; **PyPy/free-threading/JIT/subinterpreter = farkındalık (1 ders), "öğren" değil**. | **[Ö]** |
| E6 **[Ö]** | **3.14 sub-interpreters / t-strings / deferred annotations T13'te erken** (alakasız gelecek-spekülasyonu) | Expert/capstone civarına "modern Python manzarası" tek modülde topla. | **[Ö]** |
| E7 **[Ö]** | **T19 İstatistik bir DS kursu kadar şişkin** (ANOVA post-hoc Tukey/Kruskal-Wallis vb.) genel/backend senior için | Çıkarımsal derinlik **data-ML dalına** taşı; core path'te betimleyici + temel hipotez yeterli. (Not: A3 eklemeleri bu dalın içinde.) | **[Ö]** |
| E8 **[Ö]** | **T40 GUI tam track** DS/ML path'i için ~sıfır değer | DS/ML dalından çıkar; genel/app dalında opsiyonel kalsın. | **[Ö]** |
| E9 **[Ö]** | **Tüm Web fazı (T34-39) + concurrency derinliği (T30-33)** DS/ML path'inde balast | DS/ML dalı için Faz G'den sadece **minimal FastAPI serving** (predict endpoint) çek; gerisi backend dalı. T30-33'ün çoğu DS dalında opsiyonel. | **[Ö]** |
| E10 **[İ]** | **T12'de metaclass + data/non-data descriptor önceliği + `__set_name__` + `__prepare__` derinliği** Faz B ortasında çok ağır | Faz B'de **kavramsal farkındalık**; derin uygulama expert'e (B1.1 ile hizalı). | **[İ]** |
| E11 **[İ]** | **Tekrar şişmesi genel** (GIL ×4-5, async ×4, profiling ×3, exception/contextlib ×3) | Tek otoriter track + diğerlerinden referans (C12 ile aynı aksiyon; dedup capstone öncesi yapılmalı). | **[İ]** |

---

## ÖZET — EN KRİTİK 10 AKSİYON (uygulama sırası)
1. **Big-O'yu öne çek** (T3↔T4) — erken veri-yapısı kararları complexity'siz (C1).
2. **Test'i T9 sonrasına çek** (C2) — TDD kültürü; sonraki tüm kod test-first.
3. **Mocking'de `patch`-where-used + fakes vs mocks** ekle (A2.1, B3.1) — T25.
4. **MRO/`super()`/cooperative inheritance** + **is/==/aliasing/copy/interning** ayrı modül (A1.1-A1.2) — T9/T12.
5. **"NE ZAMAN KULLANMAMALI" yargı modülü** ekle (A1.3) — senior↔staff ayıracı.
6. **T19'a deney disiplini**: power + çoklu karşılaştırma + A/B/peeking + Bayes (A3) ve **CLT'yi hipotezden ayır** (C6).
7. **T23'ü böl, LLM/RAG'i derinleştir**: RAG eval + chunking/reranking/hybrid (A4, E3).
8. **T24'ü genişlet**: drift (PSI/KS) + feature store + LLMOps + training-serving skew (A5, B7).
9. **System Design + Resilience ayrı faz**: CAP/sharding/circuit breaker/outbox/pool sizing/SLO + K8s gerçek operasyon (A6).
10. **İşaretleme düzelt**: T18 polars→🟠, T32 asyncio çekirdeği→🟢, T23 klasik NLP→🟢, T14 subprocess→🟠 (D1-D4) **+ track'leri yola dallandır & T13'ü hafiflet** (E1-E2).

---

## Ham Kritikler (3 lens)

### Lens 1

Tüm araştırma dosyasını okudum (2275 satır, 11 domain). Şimdi konsolide müfredatı (46 track) ham araştırmaya karşı adversarial olarak değerlendirebilirim. Ham araştırmada hangi senior-kritik konuların geçtiğini, konsolide müfredatta nelerin korunduğunu/elenmiş olabileceğini gördüm. Analizimi sunuyorum.

# ADVERSARIAL MÜFREDAT ELEŞTİRİSİ — Dil/CS/Idiyom/Test Odaklı

Ham araştırma (1653 ders, 11 domain) ile konsolide müfredatı (46 track) karşılaştırdım. Konsolidasyonda **odak alanımda gerçek senior-kritik kayıplar** var. "İyi görünüyor" değil; somut delillerle:

---

## 1) EKSİK SENIOR-KRİTİK KONULAR

### A. Dil ustalığı / Data Model (en ciddi kayıplar)

| Konu | Durum | Nereye | Neden senior şart | Severity |
|---|---|---|---|---|
| **Kimlik/mutability/kopya derinliği** (`is` vs `==`, aliasing, int/string interning, shallow/deep copy, savunmacı kopyalama) | T12 "dunder derin" altında ima ediliyor ama **açık değil**. Ham araştırmada bunun ayrı bir modülü var (satır 1856). | T9 sonu + T12 | Production'daki en sinsi bug sınıfı: paylaşılan mutable state. "kopyaladım sanırken referans paylaştım". Mülakat klasiği. | **Kritik** |
| **MRO / C3 linearization / `super()`'in cooperative doğası / `__init_subclass__`** | T9 (inheritance) ve T12'de **hiç adı geçmiyor**. Ham araştırmada ayrı modül (satır 1948). | T12 veya T9 ileri | `super()` "parent çağırır" sanılır; gerçekte MRO'da bir sonrakini çağırır. Diamond problem, mixin tasarımı, kırık `__init__` zincirleri. | **Kritik** |
| **Metaclass & class metaprogramming** (`type()` 3-arg, `__prepare__`, `__new__`/`__init__` sırası, ABCMeta/enum/Django ORM temeli) | Konsolide müfredatta **hiç yok**. "metaprogramming" T12 başlığında geçiyor ama içerik dökümünde metaclass yok. | T12 sonu (expert alt-modül) | Senior'ın bilmesi + **ne zaman KULLANMAMASI** gereken yargı. Django/SQLAlchemy/enum'un sihrini açıklayan katman. | **Önemli** |
| **`__getattr__` vs `__getattribute__` / dinamik attribute** | Yok. | T12 | Lazy loading, proxy, ORM field erişimi. Descriptor ile birlikte "attribute erişim kontrolü"nün yarısı. | **Önemli** |
| **9 çeşit callable / `operator` modülü (itemgetter/attrgetter/methodcaller) / positional-only `/` ve keyword-only `*` (PEP 570)** | T5/T10'da kısmi. `operator` modülü ve param türleri **hiç yok**. | T5 + T10 | `sorted(key=attrgetter(...))` idiyomu; API tasarımında `/`,`*` zorunluluğu senior imzasıdır. | İyi-olur |

### B. CS Temelleri (T15) — sıkıştırma kaybı

T15 tek track'e **2 ayrı domainin** (Concurrency&Performans CS bölümü + GUI/CS altyapı domaini) içeriği sıkıştırılmış. Kayıplar:

| Konu | Durum | Nereye | Neden | Severity |
|---|---|---|---|---|
| **`bisect` / sıralı veride O(log n) arama-ekleme** | T15'te "arama/sıralama" var ama `bisect` adı yok (ham: satır 1242). | T15 | Pratik binary search'ün stdlib yolu; senior `bisect.insort` refleksi. | **Önemli** |
| **Amortized complexity** (`list.append` neden O(1), over-allocation) | T15'te belirsiz. Ham araştırmada 3 ayrı yerde vurgulanmış. | T15 | "list = dynamic array" CPython iç yapısı; mülakat sorusu. | **Önemli** |
| **String concat O(n²) tuzağı (`+` vs `join`)** | T15/T33'te net değil. | T15 veya T10 | Klasik gizli-maliyet bug'ı; senior refleksi. | İyi-olur |
| **Two's complement / bitwise gerçek kullanım (flag/mask/permission)** | T15 "sayı sistemleri" diyor; bitwise + IEEE-754 derinliği ham araştırmada ayrı modül (satır 1194). T2'de bool var ama bitwise yok. | T15 | `0.1+0.2`, `math.isclose`, finansal Decimal kararı; flag-based izinler. | **Önemli** |
| **Dijkstra / topolojik sıralama sezgisi** | T15 "graf" diyor; BFS/DFS muhtemelen var ama topolojik sort (bağımlılık çözümü) belirsiz. | T15 | Bağımlılık grafı, build sistemleri, scheduling. | İyi-olur |

### C. Test Disiplini (T25) — kritik daraltma

T25 tek satıra sıkışmış: "pytest, fixtures/parametrize/mocking, TDD/coverage/hypothesis". Ama ham araştırma bunu **3 modüle** (Test I/II/III) ayırıyor ve kritik nüanslar var:

| Konu | Durum | Nereye | Neden | Severity |
|---|---|---|---|---|
| **`patch`'i doğru yere uygulama** ("where it is used, not where defined")** | T25'te yok (ham: satır 2132). | T25 | Mocking'in **1 numaralı** junior hatası. Bunu öğretmeyen mocking dersi zararlıdır. | **Kritik** |
| **Fakes vs Mocks vs Stubs ayrımı / in-memory fake repo tercihi** | Yok (ham: satır 2136). | T25 | Aşırı-mocklama anti-pattern'i; senior "implementasyon detayına bağlanma" der. | **Önemli** |
| **Coverage'in yalanları (%100 line ≠ branch ≠ hatasız)** | T25 "coverage" diyor ama yalanları yok. | T25 | "%100 hedef" yanlış öğretilir; senior branch coverage + gate olarak kullanır. | **Önemli** |
| **Test smells (kırılgan/yavaş/sıralı-bağımlı test)** | Yok. | T25 | Senior PR review dili. | İyi-olur |
| **Fixture scope (function/module/session) maliyet-izolasyon dengesi** | "fixtures" tek kelime; scope nüansı yok. | T25 | Yanlış scope = test sızıntısı veya yavaşlık. | **Önemli** |

### D. Tipleme (T13) — büyük ölçüde iyi, ama 2 boşluk

| Konu | Durum | Nereye | Neden | Severity |
|---|---|---|---|---|
| **Variance (covariant/contravariant/invariant) + bound/constrained TypeVar** | T13'te Generic/TypeVar ima ama variance **yok** (ham: satır 1967, 1573). | T13 | Generic container tasarımında doğruluk; pyright strict'te patlar. | **Önemli** |
| **TypeVarTuple/Unpack (PEP 646), Unpack[TypedDict] **kwargs (PEP 692)** | Yok. | T13 (expert) | Shape typing (numpy), kwargs tipleme. Edge ama senior+. | İyi-olur |
| **`type:ignore` disiplini / `Any` kaçış kapıları / gradual typing stratejisi** | T13'te belirsiz. | T13 | Strict mypy'ye **kademeli** geçiş gerçek-dünya becerisi. | **Önemli** |

### E. Idiyomatik tasarım / mühendislik yargısı

| Konu | Durum | Nereye | Neden | Severity |
|---|---|---|---|---|
| **"NE ZAMAN KULLANMAMALI" yargısı** (metaclass/descriptor/decorator over-engineering; Pythonic > clever)** | Ham araştırmada ayrı bir kapanış modülü var (satır 2092). Konsolidede **hiç yok**. | T12 sonu veya T28 | Senior'ı staff'tan ayıran tam olarak bu. "yapabilirim" ≠ "yapmalıyım". | **Kritik** |
| **EAFP vs LBYL felsefesi (race-condition açısından EAFP üstünlüğü)** | T6'da exception var ama EAFP/LBYL **adı yok** (ham: satır 1567). | T6 | Pythonic hata yaklaşımının çekirdek karar çerçevesi. | **Önemli** |
| **`weakref` / WeakValueDictionary (cache'te bellek sızıntısı çözümü)** | T12/T33'te belirsiz; ham araştırmada 3 yerde kritik. | T12 veya T33 | Cache + `lru_cache` instance-method sızıntısının çözümü. | **Önemli** |

---

## 2) YANLIŞ SIRALAMA / ÖN KOŞUL HATALARI

1. **T15 (CS: Big-O, veri yapıları) çok GEÇ (Faz B sonu).** Closure, decorator, comprehension performansını T10–T12'de öğretiyorsun ama "list `in` O(n) vs set O(1)", amortized cost, Big-O sezgisi **daha sonra** geliyor. Sonuç: öğrenci T3 (veri yapıları) ve T10 (comprehension) sırasında "hangi yapı niçin" kararını **Big-O olmadan** veriyor. **Big-O + temel complexity sezgisi T3 ile T4 arasına** veya en geç T10 öncesine alınmalı. Ham araştırma da Big-O'yu `[intermediate]` işaretliyor — senin koyduğun yer (Faz B sonu) çok ileri.

2. **Pattern matching iki kez, ön koşulu kırık.** T4'te `match-case` (temel) var, T13'te "pattern matching ileri" var. Ama `__match_args__` ile **class pattern** dataclass'a bağlı (T9/T12). T13 ileri pattern matching, T9 dataclass'tan sonra gelmeli — şu an T13 Faz B'de, dataclass T9 Faz A'da; bu OK. Ama **T4'teki temel match-case**, dataclass/destructuring tanışmadan "structural" yönünü gösteremez; T4'te sadece literal/capture'la sınırlı tutulduğu açıkça belirtilmeli yoksa erken karmaşa.

3. **Descriptors (T12) → property (T12) sırası ters riski.** Ham araştırma "property'nin sınırı → descriptor ihtiyacı" sırasını izliyor (satır 1926-1927). T12 dökümünde "properties, descriptors" birlikte; property **önce**, descriptor **sonra** gelmeli, aksi halde motivasyon yok. Sıra netleştirilmeli.

4. **Type hints girişi T9'da (OOP) "type hints giriş" + T13'te derin.** Ama T5 (fonksiyonlar) ve T10 (fonksiyonel) tip-annotation olmadan öğretiliyor olabilir. **Temel fonksiyon annotation'ı T5'e** çekilmeli; modern kod tabanı baştan tip-hinted düşünmeli.

5. **Concurrency'nin GIL'i 3 kez tekrar (T30, T33, T15 dolaylı).** Sıralama hatası değil ama T30'da "GIL gerçeği" tam, T33'te tekrar, ayrıca Web (T34-35) async'i ayrı anlatıyor. Tekrarın kasıtlı (spiral) mı yoksa konsolidasyon artığı mı olduğu belirsiz — **function coloring / "her şeyi async yapma" antipattern** (ham: satır 333-343) hiçbirinde net değil; bu eklenmeli.

---

## 3) YANLIŞ BROWSER/PRO-MOD İŞARETLEMESİ (Pyodide gerçeği)

Pyodide WASM = tek-thread, gerçek subprocess yok, gerçek socket yok, GUI yok, ağır native ML yok. Konsolide işaretlemede şu **çelişkiler/hatalar** var:

| Track | Mevcut işaret | Sorun | Doğrusu |
|---|---|---|---|
| **T25 Test Disiplini** | 🟢 (browser) | pytest saf-Python kısmı tarayıcıda çalışır AMA **mocking subprocess/network**, `pytest-cov` coverage ve `hypothesis` bazı stratejileri kısıtlı. Ham araştırma bunu `[browser]` + uyarı diyor. | 🟢 ama "fixture/mock saf-Python, gerçek I/O mock'u sınırlı" notu şart |
| **T31 threading/multiprocessing** | 🟠 (pro-mod) — doğru | ✓ Pyodide tek-thread; doğru işaretlenmiş. | OK |
| **T16 SQL (sqlite3)** | 🟢 | sqlite3 Pyodide'de **in-memory** çalışır ✓ ama "kalıcı DB, PostgreSQL, EXPLAIN ANALYZE" Pro Mod. Track tek 🟢 — **karma** olmalı. | 🟢/🟠 karma |
| **T17 NumPy / T18 pandas** | 🟢 | ✓ Pyodide'de çalışır. Ama **Polars tarayıcıda ön-derli değil** (ham: satır 862). T18 "polars" 🟢 görünüyor → **yanlış**. | Polars kısmı 🟠 |
| **T23 DL (PyTorch)** | 🟠 — doğru | ✓ | OK |
| **T36 Flask/Django** | 🟠 | ✓ gerçek sunucu Pro Mod. Ama **saf REST/Pydantic/SQL mantığı** browser'da öğretilebilir (ham: satır 428). Tamamı 🟠 işaretlemek **fazla katı** — Pydantic v2 (T34) browser'da çalışır. | T34 Pydantic kısmı 🟢 |
| **T41 Scraping** | 🟠 | ✓ ama **Selenium/Scrapy/gerçek socket** Pyodide'de **çalışmaz**, requests bile CORS-kısıtlı (httpx browser transport gerekir). Track içinde "BeautifulSoup parsing 🟢, Selenium/Scrapy 🟠" ayrımı **yapılmamış** — toptan 🟠 ama BS4 HTML parse tarayıcıda olur. | İç ayrım şart |
| **T40 GUI (Tkinter/PyQt)** | 🟠 — doğru | ✓ Pyodide'de Tkinter/Qt yok. | OK |
| **T15 / dil-içi domain** | T15 🟢 | ✓ saf CPython davranışı tarayıcıda. Ama **free-threading/sub-interpreter/JIT** (3.13+ build) Pro Mod (ham: satır 1831). T13/T33'te bu ayrım var mı belirsiz. | free-threading kısmı 🟠 |
| **T8 pickle / T14 subprocess** | T14 🟢? | subprocess **gerçek process spawn Pyodide'de çalışmaz** (ham: satır 1507). T14 "subprocess" içeriyor ve Faz B 🟢 — **yanlış**, subprocess kısmı 🟠. | subprocess 🟠 |

**Özet browser hatası:** T18(Polars), T14(subprocess), T34/T36(Pydantic vs sunucu ayrımı), T41(BS4 vs Selenium/Scrapy ayrımı), T16(kalıcı DB) — bunlar **track-içi karma** olması gerekirken tek bayrakla işaretlenmiş.

---

## 4) FAZLA / ŞİŞİRİLMİŞ / YAGNI (yeni başlayanı boğar)

1. **T13 erken ve aşırı yüklü.** "PEP604/695, Protocol, TypedDict, Literal, overload, 3.12-3.14, pattern matching ileri" hepsi **Faz B'de (orta)**. Bir öğrenci daha decorator/descriptor'ı yeni öğrenirken ParamSpec/overload/TypeVarTuple = **bilişsel aşırı yük**. `overload`, `ParamSpec`, variance, TypeVarTuple **expert** seviyeye (Faz E civarı, gerçek kütüphane yazarken) ertelenmeli. Faz B'de sadece: builtin generics, `| None`, Protocol temel, TypedDict yeter.

2. **T19 İstatistik track'i bir veri-bilimi kursu kadar şişkin.** "betimleyici, dağılımlar, olasılık, çıkarımsal, güven aralığı, bootstrap, t/ANOVA/ki-kare/p, korelasyon" — bu **genel Python senior'ı** için YAGNI. Bir backend/platform senior'ının ANOVA post-hoc Tukey'e ihtiyacı yok. Bu, "ML/DS yoluna girenler için opsiyonel branch" olmalı; **çekirdek track olarak işaretlenmesi** genel öğrenciyi boğar. (Odak alanım dışı ama yapısal kusur.)

3. **3.14 sub-interpreters / t-strings / deferred annotations T13'te erken.** Bunlar "ileri görüş" — Faz B'de bir öğrenci için **alakasız gelecek-spekülasyonu**. Expert/capstone civarına "modern Python manzarası" olarak toplanmalı; orta seviyede dağıtılması dikkat dağıtır.

4. **T33'te Cython/numba/PyPy/free-threading/JIT hepsi bir arada.** Vectorization (numpy) ≠ Cython ≠ PyPy ≠ JIT — bunlar farklı karar bağlamları. Bir track'e tıkmak "karar ağacı" yerine **araç-listesi ezberi** üretir. En azından "vectorization (yaygın)" ile "native compilation (nadir)" ayrılmalı; PyPy/free-threading **farkındalık** seviyesinde tutulmalı, "öğren" değil.

5. **Tekrar şişmesi:** GIL (T15, T30, T33, T34), async (T32, T34, T35, ayrıca dil-içi domain), profiling (T29, T33, stdlib domain), exception/contextlib (T6, T12, stdlib domain). Konsolidasyonda bu domainler birleştirilirken **dedup yapılmamış** olabilir. Spiral tekrar pedagojik olarak iyi **ama** her tekrarın "bu sefer hangi yeni katman" olduğu net değilse YAGNI/kafa karışıklığı. T34-35'teki async, T32'ye **referans** vermeli, yeniden anlatmamalı.

---

## EN KRİTİK 5 AKSİYON (öncelik sırası)

1. **Mocking'de `patch`-where-used kuralı + fake vs mock** ekle (T25) — yokluğu zarar verir.
2. **MRO/`super()`/cooperative inheritance** ekle (T12/T9) — `super()` yanlış öğreniliyor.
3. **`is`/`==`/aliasing/copy + interning** ayrı modül yap (T9 sonu/T12) — en sinsi bug sınıfı.
4. **Big-O'yu öne çek** (T3-T4 arası) — veri yapısı kararları complexity'siz veriliyor.
5. **Browser/pro-mod karma işaretlemesi** düzelt: Polars(T18), subprocess(T14), Selenium/Scrapy(T41), Pydantic vs sunucu(T34/T36), free-threading.

**Ayrıca eklenecek "yargı" katmanı (kritik):** "Bu özelliği NE ZAMAN KULLANMAMALI" (metaclass/descriptor/clever-code) modülü — ham araştırmanın vurguladığı, konsolidede tamamen kaybolan, senior↔staff ayıracı.

İlgili kaynak dosya: `/Users/armert/Desktop/PythonOgretici/docs/superpowers/specs/curriculum-research-raw.md` (dil ustalığı domaini satır 1829-2105; test/SE domaini 2108-2275; CS/GUI domaini 1178-1345; stdlib domaini 1348-1614).

### Lens 2

Tüm ham araştırmayı (10 domain) ve konsolide müfredatı okudum. Şimdi adversarial değerlendirmemi yazıyorum.

# ADVERSARIAL DEĞERLENDİRME — Veri Bilimi / İstatistik / ML / MLOps / Modern AI Odaklı

Ham araştırma (1653 ders, 10 domain) ile konsolide 46-track müfredatı karşılaştırdım. Konsolidasyon, ham araştırmadaki birçok kritik konuyu **eleyerek** sıkıştırmış. Aşağıda gerçek kusurlar — "iyi görünüyor" demeden.

---

## 1) EKSİK SENIOR-KRİTİK KONULAR (odak alanında)

### İstatistik / Olasılık / Deney Disiplini

| # | Eksik konu | Nereye | Neden senior için şart | Severity |
|---|-----------|--------|----------------------|----------|
| 1.1 | **Bayesçi çıkarım / Bayes faktörü / prior-posterior** | T19'a ek faz | T19 tamamen frequentist (t/ANOVA/ki-kare/p). Senior 2026'da A/B testte Bayesçi yaklaşımı, posterior'u, credible interval'ı bilmek zorunda. Ham araştırmada "Bayes sezgisi" geçiyor ama konsolidede yok. | **Kritik** |
| 1.2 | **Güç analizi / örneklem büyüklüğü planlama (a priori power)** | T19 | Ham araştırma "power, örneklem planlama" diyor; konsolide T19 maddesinde "power" tek kelime bile yok. A/B test tasarlayamayan senior olmaz — testi başlatmadan önce n hesaplanır. | **Kritik** |
| 1.3 | **Çoklu karşılaştırma düzeltmesi (Bonferroni/FDR/Benjamini-Hochberg) + p-hacking** | T19 | Ham araştırmada ayrı bir track ("Çoklu Karşılaştırma, Korelasyon ve Kovaryans"). Konsolide T19'da "korelasyon" var ama **çoklu test düzeltmesi düşmüş**. Bu senior etiği — eksikliği kabul edilemez. | **Kritik** |
| 1.4 | **Nedensellik (causal inference): confounder, A/B test mekaniği, DAG, diff-in-diff sezgisi** | Yeni alt-track (T19/T21 arası) | "Korelasyon ≠ nedensellik" klişesi var ama nedensel çıkarım metodolojisi (treatment effect, confounding kontrolü) tamamen yok. Senior DS'in en ayırt edici becerisi. Simpson paradoksu var ama tedavisi yok. | **Önemli** |
| 1.5 | **A/B test / online deney metodolojisi** (peeking problemi, sequential testing, novelty effect, CUPED) | T19 veya T24 | Müfredatta "A/B test verisi" mini-proje olarak geçiyor ama **deney tasarımı disiplini** (randomizasyon, guardrail metrikleri, peeking) yok. ML/DS senior ilanlarının çekirdeği. | **Kritik** |

### pandas / NumPy Derinliği

| # | Eksik konu | Nereye | Neden | Severity |
|---|-----------|--------|-------|----------|
| 1.6 | **NumPy strides / memory layout derinliği (as_strided, ascontiguousarray)** | T17 | Ham araştırma "strides" diyor; konsolide T17 "view/copy, broadcasting" var ama strides mekaniği yok. Senior'ın "neden bu reshape kopya, bu değil" cevabı strides'tadır. | İyi-olur |
| 1.7 | **PyArrow backend / dtype_backend='pyarrow' (pandas 2.x/3.0)** | T18 | Ham araştırma defalarca vurguluyor ("2026 standardı"). Konsolide T18 "+polars" diyor ama PyArrow string/nullable backend yok. Bellek ve null-handling için kritik modern beceri. | **Önemli** |
| 1.8 | **Copy-on-Write (pandas 3.0 varsayılanı)** | T18 | Ham araştırma açıkça anıyor. Konsolide T18'de "SettingWithCopy" var ama CoW paradigma değişimi yok — bu 3.0'da davranışı tamamen değiştiriyor. | **Önemli** |

### Feature Engineering / ML Metodolojisi

| # | Eksik konu | Nereye | Neden | Severity |
|---|-----------|--------|-------|----------|
| 1.9 | **Olasılık kalibrasyonu (Platt/isotonic, reliability diagram)** | T22 | Ham araştırmada açık bir madde. Konsolide T22 "metrikler" diyor ama kalibrasyon yok. Risk skoru/olasılık üreten her production modelde şart; kalibre olmayan olasılıkla iş kararı verilmez. | **Önemli** |
| 1.10 | **Threshold tuning (predict_proba + iş kuralı, 0.5 sihirli değil)** | T22 | Ham araştırma "çoğu kurs predict() 0.5 kullanır, threshold tuning öğretmez" diye uyarıyor. Konsolide T22'de bu kayıp. Dengesiz veride operasyonel karar bu. | **Önemli** |
| 1.11 | **Model yorumlanabilirliği: SHAP / permutation importance / partial dependence** | T22 veya T23 | Ham araştırmada var ("SHAP tanıtım"). Konsolide hiçbir track'te SHAP/explainability yok. Regülasyonlu sektörlerde (finans/sağlık) senior için zorunlu. | **Önemli** |
| 1.12 | **Slice/segment bazlı hata analizi + fairness sinyalleri** | T22 | Ham araştırma vurguluyor: "genel skor iyi, alt grupta felaket". Konsolidede yok. Staff seviyesi sorumluluk. | İyi-olur |
| 1.13 | **Nested cross-validation (hiperparametre seçiminin iyimser yanlılığı)** | T22 | Ham araştırmada açık madde. Konsolide T22 "CV/hyperparam" diyor ama nested CV ayrımı yok — bu junior/senior çizgisi. | **Önemli** |

### MLOps / Modern AI (LLM/RAG)

| # | Eksik konu | Nereye | Neden | Severity |
|---|-----------|--------|-------|----------|
| 1.14 | **RAG değerlendirme (faithfulness, context precision/recall, LLM-as-judge)** | T23 | Ham araştırma "RAG'de en çok atlanan: nasıl DEĞERLENDİRİLİR" diyor. Konsolide T23 "LLM/RAG giriş" tek satır — değerlendirme yok. RAG'i ölçemeyen senior, hallüsinasyonlu sistem teslim eder. | **Kritik** |
| 1.15 | **RAG ileri: chunking stratejileri, hybrid search (dense+BM25), reranking** | T23 | Ham araştırma "gerçek darboğaz retrieval, reranking en yüksek ROI" diyor. Konsolide "giriş" seviyesinde bunu kapsamaz. 2026 en aranan beceri. | **Kritik** |
| 1.16 | **LLM gözlemlenebilirliği: token/cost/latency/quality izleme, prompt versiyonlama, eval pipeline** | T24 | Ham araştırma "LLM için ek observability (token/cost/quality)" diyor. Konsolide T24 klasik MLOps'a odaklı, LLMOps yok. | **Önemli** |
| 1.17 | **Feature store (offline/online tutarlılık, training-serving aynı feature)** | T24 | Ham araştırmada açık madde. Konsolide T24'te yok. Ekip ölçeğinde ML için omurga kavram. | **Önemli** |
| 1.18 | **Data/concept drift izleme (PSI, KS testi, Evidently) + retraining tetikleyicileri** | T24 | Ham araştırma "deploy edildiği an model bozulur" diye ayrı track ayırmış. Konsolide T24 "monitoring/drift" tek kelimeyle geçiyor — derinlik kaybolmuş. En pahalı production hatası. | **Kritik** |
| 1.19 | **Training-serving skew + ONNX serialization tuzakları** | T24 | Ham araştırmada açık. Konsolide T24 "deployment/serving" altında belirsiz. Skew, sessiz model çöküşünün #1 nedeni. | **Önemli** |
| 1.20 | **Agent / tool-use / function calling mimarisi** | T23 | 2026'da LLM uygulamalarının çoğu agentic. Ham araştırma "agent ve tool-use sezgisi" diyor; konsolide hiç anmıyor. | İyi-olur |

---

## 2) YANLIŞ SIRALAMA / ÖN KOŞUL HATALARI

| # | Sorun | Detay |
|---|-------|-------|
| 2.1 | **T19 İstatistik, T17/T18 NumPy/pandas'tan SONRA ama T20 EDA'dan ÖNCE — ters bağımlılık** | EDA (T20) metodolojisi "missingness mekanizması (MCAR/MAR/MNAR), outlier, Simpson paradoksu" gerektirir; bunlar T19 istatistik bilgisine dayanır. Sıralama doğru ama **T20 EDA, T19'un çıkarımsal kısmını (CI/bootstrap/hipotez) zaten varsaymalı**. Daha kötüsü: T21 ML "leakage-free" T19'daki örnekleme/dağılım bilgisini ister — ama T19 ile T21 arasında EDA disiplini (T20) doğru konumda. Asıl hata aşağıda. |
| 2.2 | **Olasılık (T19 içi) → CLT → hipotez testi zinciri tek track'e sıkışmış; CLT t-test'in ÖN KOŞULU ama aynı modülde** | Ham araştırma bunları AYRI track'lere bölmüş (olasılık → çıkarımsal → hipotez). Konsolide T19 hepsini tek track yapmış. CLT anlaşılmadan güven aralığı/t-test ezber kalır. Pedagojik olarak **olasılık+CLT, hipotez testinden önce ayrı faz olmalı**. |
| 2.3 | **Feature engineering (T21) ML algoritmalarından (T22) ÖNCE — ama target encoding leakage'ı CV (T22) bilmeden öğretilemez** | T21'de "target encoding fold içinde" deniyor ama fold/CV kavramı T22'de. **Ön koşul ihlali**: leakage-free target encoding, cross-validation mekaniğini gerektirir. Ya CV temeli T21'e taşınmalı ya target encoding T22'ye ertelenmeli. |
| 2.4 | **SMOTE (T21) pipeline içinde "sadece train fold'una" — ama Pipeline/ColumnTransformer aynı track'in sonunda** | SMOTE'un neden pipeline içinde olması gerektiğini anlamak, leakage + CV-fold mantığını ister. T21 içi sıralama: encoding/SMOTE'tan ÖNCE pipeline mantığı verilmeli, sonra "neden pipeline içine koyuyoruz" anlam kazanır. Mevcut sıra tersine risk taşıyor. |
| 2.5 | **T18 pandas zaman serisi, T19 istatistikten önce** | Zaman serisinde "leakage önleme (geleceği görmeyen pencere)" T18'de geçiyor ama bu kavram T19 örnekleme/T21 ML leakage bilgisini varsayar. Sezgisel ama tam kavranması için ileri referans gerektiriyor — kabul edilebilir ama not edilmeli. |
| 2.6 | **Görselleştirme (T20) istatistikten (T19) sonra doğru; ANCAK EDA içindeki "Anscombe dörtlüsü/önce görselleştir" T20'de, korelasyon T19'da — dağılmış** | Anscombe, korelasyonu görselleştirmenin neden şart olduğunu gösterir; korelasyon (T19) ile Anscombe (T20 EDA) arasında kopukluk. Birlikte olmalı. |

---

## 3) YANLIŞ BROWSER/PRO-MOD İŞARETLEMESİ (Pyodide gerçekliği)

Pyodide WASM kısıtları: tek-thread, ~2GB bellek tavanı, gerçek subprocess/GPU/native-thread yok. Bu lensle:

| # | Track/madde | Mevcut işaret | Sorun | Doğrusu |
|---|-------------|---------------|-------|---------|
| 3.1 | **T23 Derin Öğrenme & Modern AI** | 🟠 pro-mod (komple) | **Aşırı geniş işaretleme.** PyTorch eğitimi/GPU → pro-mod DOĞRU. Ama T23 içindeki **klasik NLP (TF-IDF, BoW, n-gram, sklearn metin sınıflandırma)** tarayıcıda çalışır. Ham araştırma bunu açıkça "browser" işaretlemiş. **LLM/RAG'in API tüketen kısmı** (embedding API çağrısı, cosine similarity, prompt) — Pyodide'de fetch ile API çağrısı mümkün → mixed olabilir. | T23'ü ayır: klasik NLP 🟢, embedding/cosine/prompt mantığı 🟢/mixed, PyTorch/HF ağır model 🟠 |
| 3.2 | **T18 pandas (+polars)** | 🟢 browser | **Polars Pyodide'de ön-derli (pre-built) DEĞİL.** Ham araştırma açıkça "Polars tarayıcıda çalıştırma Pro Mod" diyor. pandas 🟢 doğru ama **polars kısmı mixed/promod** olmalı. Yanlış işaret. | pandas 🟢, polars kavram 🟢 + çalıştırma 🟠 |
| 3.3 | **T19 İstatistik (scipy.stats)** | implicit 🟢 | scipy Pyodide'de mevcut → 🟢 doğru. Ama **statsmodels** (ANOVA/regresyon detay, Tukey post-hoc) Pyodide'de her zaman ön-derli değil; micropip ile yüklenebilir ama garanti değil. Not düşülmeli. | scipy.stats 🟢, statsmodels mixed |
| 3.4 | **T21 SMOTE (imbalanced-learn)** | 🟢 browser | imbalanced-learn saf-Python + sklearn bağımlı → Pyodide'de micropip ile yüklenebilir, çalışır → 🟢 muhtemelen doğru ama **test edilmeli**, garanti değil. | 🟢 (doğrulanmalı) |
| 3.5 | **T24 MLOps tamamı** | 🟠 pro-mod | DOĞRU (serving, registry, drift, Docker hepsi gerçek altyapı). Ancak **deney takip mantığı (MLflow API kavramı) ve drift metriği hesabı (PSI/KS testi saf-Python)** tarayıcıda kavramsal+hesaplanabilir. Tamamı 🟠 işaretlemek bazı öğretilebilir parçaları gizliyor. | Çoğu 🟠, drift metrik hesabı 🟢-kavram |
| 3.6 | **T23 RAG — vektör DB** | 🟠 | Gerçek vektör DB (Pinecone/Chroma server) pro-mod; ama **in-memory cosine similarity + numpy ile mini-RAG** tarayıcıda çalışır. Tamamı promod işaretlemek yanlış. | Mini-RAG mantığı 🟢, gerçek vektör DB 🟠 |
| 3.7 | **Ham araştırmadaki mlxtend (association rules), Isolation Forest, LOF** | Veri madenciliği track'i konsolidede T39'a/T22'ye dağılmış | Bunlar Pyodide'de micropip ile çalışır (saf sklearn) → 🟢. Konsolide bunu net işaretlemiyor. | 🟢 |

---

## 4) FAZLA / ŞİŞİRİLMİŞ / YENİ BAŞLAYANI BOĞABİLECEK YERLER (YAGNI)

| # | Yer | Sorun | Öneri |
|---|-----|-------|-------|
| 4.1 | **T23 tek track'e CV + NLP + Transformer + LLM + RAG sıkıştırılmış** | Bu **devasa**. Ham araştırmada bunlar 5+ ayrı track. Tek "🟠 giriş" track'i ya yüzeysel kalır ya öğrenciyi boğar. Senior'a götürmek isteyen müfredatta bu en kritik alan; sıkıştırma onu sakatlıyor. | T23'ü en az 2'ye böl: (a) DL temelleri + CV/NLP, (b) LLM/RAG mühendisliği ayrı track. |
| 4.2 | **T13 İleri Tipleme — PEP 604/695, ParamSpec, TypeVarTuple, variance, t-strings** | Bu **Faz B'de (orta seviye)** çok erken ve aşırı. Bir DS/ML öğrenicisi için variance/ParamSpec/TypeVarTuple **YAGNI** — staff backend konusu, DS senior'ı için marjinal değer. Yeni başlayanı boğar. | Variance/ParamSpec/TypeVarTuple'ı opsiyonel/ileri-ek yap; Faz B'de sadece temel type hints + Protocol kalsın. |
| 4.3 | **T15 + T33 + T30-32 arasında Big-O, concurrency, profiling çok tekrarlı** | Big-O: T15'te, T33'te, hatta ham araştırmada 4 ayrı yerde. Concurrency: T30-33 + T23 + backend T34 + dil-track. **Aynı GIL anlatımı 5 kez.** DS odaklı öğrenici için bu konsantrasyon dağıtıcı ve gereksiz. | Concurrency'yi tek otoriter track'te topla; diğerlerinden referans ver. DS-track'i için T30-33'ün çoğu opsiyonel. |
| 4.4 | **Faz F (Eşzamanlılık) komple + Faz G (Web/Backend, 6 track) + Faz H + Faz I** DS/ML öğrenicisi için ağır balast | Bir Lead DS'e götürmek istiyorsak, FastAPI-derin + Django/DRF + GraphQL + Celery + Flask hepsi **YAGNI**. Model serving için "FastAPI ile predict endpoint" yeterli. Tüm web faz'ı DS için over-engineering. | DS/ML track'i için Faz G'den sadece "minimal FastAPI serving" çek; gerisi opsiyonel backend uzmanlık dalı olsun. |
| 4.5 | **T39'da DuckDB+Dask+PySpark+Airflow+dbt+star schema+SCD2 tek track** | Veri mühendisliği track'i aşırı yoğun. SCD Type 2, Kimball/Inmon, medallion, shuffle, broadcast join — bunlar **ayrı bir DE uzmanlığı**, DS senior'ı için "iyi-olur". Tek track'e tıkmak boğucu. | Ölçek-kararı (pandas→DuckDB→Spark) çekirdek; SCD2/Airflow/dbt opsiyonel DE dalı. |
| 4.6 | **T46 Capstone üç yol sunuyor ama her yol önceki 45 track'i varsayıyor** | "Web app VEYA ML pipeline VEYA veri pipeline" — ama müfredat hepsini zorunlu kılıyor. DS öğrenicisi web+Docker+CI/CD'yi geçmeden ML capstone'a varamıyorsa, **45 track sırayla = bitkinlik**. | Track'leri "core path" + "uzmanlık dalları" olarak ayır; DS dalı backend/GUI/concurrency derinliğini atlayabilsin. |
| 4.7 | **T40 GUI (Tkinter/PyQt/PyInstaller) tam track** | DS/ML senior'ı için GUI **neredeyse sıfır değer**. Ham araştırma bile bunu CS-temeli ile paketlemiş. DS path'inde tam track olarak tutmak YAGNI. | DS path'inden çıkar; genel/uygulama path'inde opsiyonel kalsın. |

---

## ÖZET — En Kritik 5 Müdahale (DS/ML odağı)

1. **T23'ü böl ve LLM/RAG'i derinleştir** — RAG değerlendirme + chunking/reranking/hybrid search eksik; 2026'nın #1 aranan becerisi tek satıra sıkışmış. (Kritik)
2. **T19'a deney disiplini ekle** — power analizi, çoklu karşılaştırma düzeltmesi, A/B test metodolojisi (peeking/sequential), Bayesçi çıkarım yok. Senior DS'in çekirdeği. (Kritik)
3. **T24 MLOps'u drift/feature-store/LLMOps ile genişlet** — "monitoring/drift" tek kelime; en pahalı production hatası burada. (Kritik)
4. **T22'ye kalibrasyon + threshold tuning + SHAP + nested CV ekle** — junior/senior çizgisini tam bu maddeler belirliyor, hepsi düşmüş. (Önemli)
5. **Browser işaretlemelerini düzelt** — Polars (🟢→mixed), klasik NLP (🟠→🟢), mini-RAG/cosine (🟠→🟢). Yanlış işaret, öğrenicinin tarayıcıda çalışabilecek değerli pratiği kaçırmasına yol açıyor.

**Ön koşul hataları:** target encoding leakage'ı CV'den önce (T21<T22 çelişkisi) ve CLT'nin hipotez testiyle aynı track'e sıkışması — pedagojik olarak en zararlı iki sıralama hatası.

**İlgili dosya:** `/Users/armert/Desktop/PythonOgretici/docs/superpowers/specs/curriculum-research-raw.md` (ham araştırma; konsolidasyonun neyi elediğini bu dosyadaki "Veri Bilimi+İstatistik" ve "ML+MLOps" domain'lerinden doğruladım — özellikle ayrı track'ler olan "Çoklu Karşılaştırma/Korelasyon", "Üretim İzleme/Drift", "Model Değerlendirme/kalibrasyon" konsolidede tek satıra indirgenmiş).

### Lens 3

Tüm 2275 satırı, 10 domain'i okudum. Ham araştırma çok zengin: orada olup konsolide 46-track müfredata girmiş/girmemiş her şeyi görebiliyorum. Şimdi adversarial eleştirimi yazabilirim.

Ham araştırmada olup konsolide müfredatta **elenmiş/zayıflatılmış** kritik konuları, sıralama hatalarını, browser/promod yanlış işaretlemelerini ve YAGNI noktalarını tespit ettim.

---

# ADVERSARIAL ELEŞTİRİ — Sıfırdan Staff'a Götürür mü?

Kısa cevap: **Dil ustalığı, test, concurrency ve veri-bilimi taraflarında evet; ama "production sistem sahipliği" (operability, reliability, distributed systems, data modeling) tarafında HAYIR.** Müfredat bir "çok iyi senior IC backend developer" üretir, gerçek bir **Staff/Platform** mühendisi değil. Aşağıda kanıtlı kusurlar.

---

## 1) EKSİK SENIOR-KRİTİK KONULAR (odak alanında)

### A. Web/API
| Konu | Nereye | Neden senior/staff için şart | Severity |
|---|---|---|---|
| **API Gateway / reverse proxy mimarisi (nginx/Envoy/Traefik) derinliği** | T38 veya T44 | T34-39'da nginx sadece "TLS termination" diye geçiyor. Staff, L7 routing, upstream timeout, connection draining, request buffering'i tasarlar. | önemli |
| **Pagination'da cursor stabilite + deep pagination** ham'da var ama konsolidede yok | T34 | Offset pagination'ın 100K offset'te neden çöktüğü (DB seek) — gerçek ölçek bug'ı | önemli |
| **Webhook tasarımı (signing, retry, idempotent receiver, replay)** | T38 | Üçüncü-parti entegrasyonun temeli; ham araştırmada bile zayıf | iyi-olur |
| **gRPC / Protobuf** hiç yok | T38 veya yeni | Servisler-arası iletişimde REST dışı standart; mikroservis dünyasında staff bunu bilir | iyi-olur |
| **Pagination/sıralama + index etkileşimi (keyset pagination)** | T16/T34 | DB ve API tasarımının kesiştiği senior noktası | önemli |

### B. Veritabanı / index / transaction
| Konu | Nereye | Neden | Severity |
|---|---|---|---|
| **Connection pool tükenmesi / pool sizing matematiği** (pool_size × worker × replica) | T37 | "async endpoint blocking" kadar yaygın production çökmesi; ham'da yüzeysel | **kritik** |
| **Outbox pattern / transactional messaging (dual-write problemi)** | T38/T39 | DB + message queue tutarlılığı — distributed systems'in #1 veri-bütünlüğü tuzağı, HİÇ yok | **kritik** |
| **Idempotency'nin DB seviyesinde uygulanması (unique constraint + upsert)** | T16/T38 | API'de idempotency-key var ama DB enforcement'ı bağlanmamış | önemli |
| **Saga / distributed transaction (2PC alternatifleri)** | yeni (T38) | Mikroservis denince transaction sınırı sorusu; tamamen eksik | önemli |
| **Partial index, covering index, index-only scan** ham'da var | T16 | Konsolidede "index/query plan" diye sıkıştırılmış — bu DE/backend mülakatının ayırt edici sorusu | önemli |
| **VACUUM/bloat, autovacuum, long transaction zararı** (PostgreSQL) | T37 | Ham'da var ("vacuum/bloat"), konsolidede yok. Üretimde "DB neden şişiyor" | iyi-olur |

### C. Sistem tasarımı / ölçeklenebilirlik (EN BÜYÜK BOŞLUK)
| Konu | Nereye | Neden | Severity |
|---|---|---|---|
| **System Design disiplini olarak ayrı track YOK** | Yeni FAZ veya T46 öncesi | Müfredatta "sistem tasarımı" parça parça dağılmış ama **load balancing, CAP, consistency models, partitioning/sharding stratejisi, CDN, queue-based load leveling** bütünleşik öğretilmiyor. Senior→Staff geçişinin TEK en önemli mülakat ekseni budur. | **kritik** |
| **Resilience patterns: circuit breaker, bulkhead, timeout budget, retry storm/thundering herd** | T32/T38 | Async'te "retry/backoff" var ama circuit breaker, bulkhead, retry amplification YOK. Dağıtık sistemde cascading failure'ın ana sebebi | **kritik** |
| **Idempotency + exactly-once illusion / at-least-once gerçeği** dağıtık seviyede | T38/T39 | Celery'de "at-least-once" geçiyor ama sistem geneli garantiler bağlanmamış | önemli |
| **Backpressure / load shedding (sadece async semaphore değil, sistem seviyesi)** | T38 | Yük altında "graceful degradation" — staff refleksi | önemli |
| **Multi-region / data locality / failover** | T44 (cloud) | Cloud track'te "failover" sadece RDS bağlamında | iyi-olur |

### D. Observability (ham çok güçlü, konsolide ZAYIFLATMIŞ)
| Konu | Nereye | Neden | Severity |
|---|---|---|---|
| **SLI/SLO/SLA + error budget** | T45 | Ham'da "golden signals" var ama **SLO/error budget yok**. Staff'ın reliability dilinin temeli. "Ne zaman alarm" var, "ne kadar hata kabul edilebilir" yok | **kritik** |
| **Alerting stratejisi: symptom-based vs cause-based, alert fatigue, on-call/runbook** | T45 | Ham'da "alert fatigue" anılmış ama track'e indirgenmemiş | önemli |
| **Cardinality patlaması (metrics/label) + maliyet** | T45 | Prometheus'u production'da batıran #1 sorun | iyi-olur |
| **Exemplars / trace-log-metric korelasyonu pratiği** | T45 | Ham'da "trace-log korelasyonu" var, korunmalı | iyi-olur |

### E. DevOps / Docker / CI-CD
| Konu | Nereye | Neden | Severity |
|---|---|---|---|
| **Kubernetes gerçek operasyon (sadece "genel bakış" değil)** | T44 | Müfredat K8s'i "over-engineering, genel bakış" diye geçiştiriyor. 2026 staff backend'i Deployment/Service/probe/HPA/resource limit/OOMKilled okumayı bilmek zorunda. "Tek uvicorn per pod" demek yetmez | **kritik** |
| **Database migration zero-downtime (expand-contract) PRATİK** | T37 | Ham'da güçlü var; T37'de "Alembic" altında ama expand-contract'ın CI/CD deploy akışıyla bağı kurulmalı | önemli |
| **Secret rotation + runtime secret injection (sadece "tanıtım" değil)** | T42/T45 | Ham'da "secret manager tanıtım" diyor — staff için "tanıtım" yetersiz, en az bir somut akış (Vault/SOPS) | önemli |
| **Container resource limits / cgroup / OOMKilled / Python memory in container** | T43 | "non-root, multi-stage" var ama resource limit + Python'un container memory'yi nasıl gördüğü yok | önemli |
| **Infra as Code (Terraform) sadece "tanıtım"** | T44 | Staff platform mühendisi için IaC artık çekirdek, "tanıtım" zayıf | iyi-olur |

### F. Güvenlik
| Konu | Nereye | Neden | Severity |
|---|---|---|---|
| **Authorization derinliği: policy engine (OPA), multi-tenancy isolation** | T35/T38 | RBAC/BOLA var ama tenant izolasyonu (en pahalı SaaS güvenlik bug'ı) yok | önemli |
| **Rate limiting'in distributed (Redis) + race-condition-free uygulaması** | T38 | Token bucket var ama distributed atomicity (Lua script) bağlanmamış | iyi-olur |
| **mTLS / servis-servis kimlik (sadece "kavramsal")** | T38 | Zero-trust mikroservis | iyi-olur |

---

## 2) YANLIŞ SIRALAMA / ÖN KOŞUL HATALARI

1. **T32 (asyncio) → T35 (FastAPI) ama T34 zaten async gerektiriyor.** FAZ F (concurrency) FAZ G'den (web) önce ama **T30-33 hepsi 🟠 pro-mod**. Yeni başlayan FastAPI'ye gelene kadar async'i pro-mod'da öğrenmek zorunda. **Async/await'in browser'da öğretilebilir saf-mantık kısmı** (coroutine, await, event loop kavramı) FAZ B'ye çekilmeli; thread/process pro-mod kalmalı. Ham araştırma bunu zaten ayırıyor (asyncio temelleri ayrı, internals ayrı) — konsolide bu ayrımı kaybetmiş.

2. **T15 (CS: Big-O, veri yapıları, ağaç/graf) FAZ B'nin SONUNDA.** Ama T3 (veri yapıları) ve T10 (comprehension/generator) bunu varsayıyor. Big-O sezgisi T3'ten hemen sonra (en geç FAZ A sonu) verilmeli; aksi halde "list vs set membership" kararını öğrenci T3'te kör veriyor. **Big-O'yu 12 track geç öğretmek = tüm erken veri-yapısı kararları ezbere.**

3. **T16 (SQL/transaction/ACID) FAZ C'de ama T37 (SQLAlchemy) FAZ G'de — arada 21 track.** Transaction izolasyon seviyeleri T16'da öğretilip 21 track sonra ORM'de kullanılıyor; pekiştirme kopuk. Index/EXPLAIN T16'da "tanıtım", asıl derinlik T37'de tekrar gerekiyor — ama T37 sadece "SQLAlchemy" başlıklı, query optimization'ı yeniden kapsamıyor.

4. **T25 (Test) FAZ E'de — yani web/API'den (FAZ G) sonra DEĞİL, önce; ama TDD'yi FastAPI endpoint'lerine uygulamak için T35'e kadar beklenmiş.** Test disiplini T9 (OOP) hemen sonrası gelmeli ki tüm sonraki kod test-first yazılsın. Şu an öğrenci 24 track test'siz kod yazıyor, sonra T25'te "şimdi test öğren" deniyor — bu TDD kültürünü öldürür.

5. **T13 (İleri tipleme: Protocol/Generic) FAZ B; ama T28 (SOLID/DIP) FAZ E'de Protocol'ü ISP/DIP için kullanıyor.** Sıra doğru ama **descriptor (ham'da güçlü ayrı modül) konsolidede T12'ye sıkışmış** — property/classmethod'un descriptor olduğu, ORM field'larının temeli olduğu kavrayışı T37 (SQLAlchemy) öncesi gerekli. Şu an T12'de "descriptors" tek satır.

6. **T19-20 (İstatistik/EDA) → T21 (ML).** Doğru. Ama **leakage** kavramı T21'de patlıyorken, T18 (pandas zaman serisi) zaten "sızıntı önleme" gerektiriyor. Time-aware split sezgisi T18'e referanslanmalı.

---

## 3) YANLIŞ BROWSER/PROMOD İŞARETLEMESİ (Pyodide gerçeği)

Pyodide = tek-thread WASM, gerçek socket/subprocess/GUI/thread yok, ~2GB bellek, ağır native ML yok.

| Track | Mevcut | Doğrusu | Gerekçe |
|---|---|---|---|
| **T15 (CS: ağaç/graf/Big-O)** | implicit 🟢 | 🟢 **doğru** ama **socket/network kısmı yoksa** | Saf algoritma browser'da çalışır; ham'daki "TCP/IP socket" kısmı Pyodide'de **gerçek socket açamaz** → o alt-konu 🟠 |
| **T32 asyncio** | 🟠 tümü | **KISMEN YANLIŞ** | `asyncio` event loop Pyodide'de **çalışır** (tek-thread cooperative zaten). Coroutine/gather/TaskGroup browser'da gösterilebilir. Sadece `asyncpg`/gerçek-socket I/O pro-mod. Tümünü 🟠 yapmak yanlış — async öğretimini gereksiz pro-mod'a hapsediyor |
| **T31 threading** | 🟠 | 🟠 **doğru** | Pyodide thread yok |
| **T17 NumPy / T21-22 sklearn** | 🟢 | 🟢 **doğru** (Pyodide'de var) ama **n_jobs=1 zorunlu** — müfredat bunu T24'te söylüyor, T22'de de uyarı şart |
| **T18 polars** | 🟢 (FAZ C) | **YANLIŞ** | Polars Pyodide'de **ön-derli değil/sorunlu**; ham araştırma bunu açıkça söylüyor ("Polars tarayıcıda ön-derli değil → çalıştırma Pro Mod"). Konsolide T18'i tümüyle 🟢 göstermiş → **polars kısmı 🟠 olmalı** |
| **T34 httpx gerçek istek** | 🟢 (browser) | **KISMEN YANLIŞ** | Pyodide'de `httpx`/`requests` gerçek ağ isteği **CORS + socket kısıtıyla** sınırlı; ancak pyodide `pyfetch`/JS fetch köprüsü var. "Ham response inceleme" idealize edilmiş — saf protokol kavramı 🟢, canlı dış API 🟠 |
| **T8 pickle / T43 Docker** | doğru | ✓ | — |
| **T40 GUI (Tkinter/PyQt)** | 🟠 | ✓ **doğru** | Pyodide'de GUI yok |
| **T41 Selenium/Scrapy** | 🟠 | ✓ **doğru** | tarayıcı/subprocess gerektirir |
| **T46 Capstone** | 🟠 | ✓ | gerçek sunucu/DB/CI gerektirir |

**En net hata: T18 polars 🟢 ve T32 asyncio'nun tümü 🟠.** İkisi de Pyodide gerçeğine aykırı (biri fazla iyimser, biri fazla kötümser).

---

## 4) FAZLA / ŞİŞİRİLMİŞ / YENİ BAŞLAYANI BOĞABİLECEK (YAGNI)

1. **T13 (İleri tipleme) FAZ B'de — TypeVarTuple/Unpack/ParamSpec/variance/PEP 696 default'ları çok erken.** Bunlar ham araştırmada "expert" seviye. Yeni-orta öğrenci PEP 695 + variance + ParamSpec'i FAZ B'de sindiremez. **Bölünmeli:** temel hint'ler FAZ B, ileri tipleme (overload/TypedDict/narrowing/variance) FAZ E (tooling/mypy ile birlikte).

2. **T12'de metaclass + descriptor derinliği FAZ B ortası — staff bile günde kullanmaz.** Ham araştırma "Metaclass'a gerçekten ihtiyacın yok" diyor. Metaclass FAZ B'de **kavramsal farkındalık** olmalı, derin uygulama değil. Şu an "data vs non-data descriptor önceliği + __set_name__ + metaclass __prepare__" yeni başlayanı boğar.

3. **T33 + T31 + T30 içinde free-threading (3.13t/3.14) + JIT + subinterpreters + Cython + numba + PyPy hepsi bir arada.** Bu, bir öğrenci için 5 ayrı uzmanlık. **free-threading/JIT/subinterpreter = "farkındalık" düzeyinde 1 ders yeter**; Cython/numba ayrı opsiyonel. Şu an FAZ F aşırı yüklü — her biri "expert" 5 modül.

4. **T39 (NoSQL + Warehouse + ETL + Airflow + dbt + DuckDB + Dask + PySpark + veri madenciliği) TEK TRACK'e tıkılmış.** Bu, ham araştırmada **8 ayrı domain modülü**. Bir track'e star schema + SCD2 + Airflow + Spark + association rules sığdırmak imkansız. **Bölünmeli** veya capstone-opsiyonel yapılmalı. Yeni başlayan için kesin boğulma noktası.

5. **T19 (İstatistik: ANOVA/post-hoc Tukey/Kruskal-Wallis/bootstrap/permütasyon/power analizi) — backend/platform hedefi için aşırı.** Müfredat "backend→staff" mi "data scientist" mi belirsiz. Backend track'i izleyen biri için T19-23'ün derinliği YAGNI. **Track'ler "yol" (backend / data / ML) olarak dallanmalı**, herkese 46 track dayatılmamalı — yoksa backend öğrencisi ANOVA'da, ML öğrencisi SQLAlchemy session lifecycle'da boğulur.

6. **T23 (DL: PyTorch + CV + NLP + transformer + LLM/RAG) tek track.** T39 ile aynı sorun: 5 domain bir başlıkta. Browser'da çalışmayan (pro-mod) ve çok derin — capstone-opsiyonel olmalı.

---

## ÖZET — En Kritik 6 Aksiyon

1. **System Design + Resilience'i (circuit breaker, bulkhead, CAP, sharding, backpressure) ayrı bir FAZ yap** — şu an en büyük staff boşluğu, dağınık.
2. **SLO/error budget + connection pool sizing + outbox pattern** ekle — üçü de "kritik", üçü de yok.
3. **K8s'i "genel bakış"tan çıkar, gerçek operasyon yap** (probe/HPA/resource limit/OOMKilled).
4. **Sıralama:** Big-O'yu FAZ A sonuna, Test'i T9 sonrası, async-saf-mantığı FAZ B'ye çek.
5. **İşaretleme düzelt:** T18 polars → 🟠, T32 asyncio çekirdeği → 🟢.
6. **Track'leri yola dallandır (backend/data/ML)** — 46 track'i herkese dayatmak en büyük YAGNI/boğulma riski.

Müfredatın **dil ustalığı (FAZ B), test disiplini (T25), concurrency teorisi ve veri-bilimi metodolojisi (leakage/p-değeri/EDA) bölümleri gerçekten staff-seviye ve çoğu kurstan üstün.** Eksik olan, "kod yazan senior"dan "sistem sahibi staff"a geçiren **operability + distributed systems + reliability** katmanı.

İlgili dosya: `/Users/armert/Desktop/PythonOgretici/docs/superpowers/specs/curriculum-research-raw.md` (1653 değil, 2275 satır; 10 domain — ham araştırma konsolideden daha zengin, özellikle DevOps/observability/DB modüllerinde konsolide sırasında **detay kaybı** olmuş).
