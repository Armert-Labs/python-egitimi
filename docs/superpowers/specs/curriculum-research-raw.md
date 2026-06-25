# Müfredat Araştırması — Ham Bulgular (workflow wf_5dbf2998-62e)

_10 domain · kaynak: 11 paralel derin araştırma ajanı · senior-must-know odaklı_

---
## DevOps + Deployment + Guvenlik (Python uygulamalarini uretime tasima)

**Özet:** Bir senior Python muhendisinin "kodu yazarim ama sonrasi DevOps'un isi" demesi 2026'da kabul edilmez. Senior; uygulamasini reproducible (tekrar-uretilebilir) sekilde paketleyebilmeli, container'a alabilmeli, secret'lari sizdirmadan yonetebilmeli, CI/CD ile guvenli pipeline kurabilmeli, 12-factor prensipleriyle ortam-bagimsiz tasarlayabilmeli, structured logging + metrics + tracing ile gozlemlenebilir hale getirebilmeli ve supply-chain/bagimlilik guvenligini ciddiye almali. Bu domain "ops ekibine atmadan once kendi ayaklari uzerinde duran servis" kurabilmektir. Tarayici tabanli ogrenme uygulamasi (Pyodide) bu konularin cogunu CALISTIRAMAZ — Docker, gercek sunucu, cloud, Linux shell tamamen "Pro Mod" (yerel kurulum) gerektirir. Browser tarafinda sadece kavramsal anlatim + .env/config tasarimi + 12-factor dusunce + guvenli kodlama (input validation) prensipleri ogretilebilir; gerisi mixed/promod olarak elle yapilmali. Mufredat sira: once Linux/shell + venv/uv (zemin), sonra 12-factor + config/secret, sonra Docker katmani, sonra CI/CD, sonra observability, sonra guvenlik/supply-chain, en uste cloud/serverless ve canli deployment.

### Linux ve Shell Temelleri (Uretim Ortaminin Dili)  `[beginner/promod]`
_Neden senior:_ Her Python uygulamasi sonunda bir Linux sunucuda/container'da calisir. Senior; SSH ile baglanir, log'a bakar, process'i oldurur, izinleri (permission) ayarlar, ortam degiskeni set eder, disk/CPU darbogazini teshis eder. Shell bilmeden uretim sorununu debug etmek imkansizdir.
- Neden Linux? Sunucu dunyasi neden Linux uzerine kurulu (container'lar bile Linux kernel kullanir)
- Dosya sistemi hiyerarsisi: /etc, /var/log, /home, /tmp, /opt ne ise yarar
- Temel komutlar: ls, cd, pwd, cp, mv, rm, mkdir, find, which
- Dosya icerigi: cat, less, head, tail (ozellikle tail -f ile canli log izleme)
- Metin isleme: grep, sed, awk, cut, sort, uniq, wc (log analizinin omurgasi)
- Pipe (|) ve redirection (>, >>, 2>&1): komutlari zincirleme
- Izinler (permissions): chmod, chown, rwx mantigi, neden 'permission denied' alirsin
- Process yonetimi: ps, top/htop, kill, kill -9, nohup, jobs, fg/bg
- Ortam degiskenleri: export, env, echo $VAR, PATH'in mantigi
- Kullanici/yetki: sudo, root nedir, neden root olarak calistirmamali
- SSH ile uzak sunucuya baglanma: anahtar (key) tabanli kimlik dogrulama, ssh-keygen, ~/.ssh/config
- Paket yoneticileri: apt/dnf temel kullanim, sistem Python'una neden dokunulmaz
- Disk/kaynak izleme: df, du, free, lsof (port kim tutuyor)
- Basit bash script yazma: shebang, degiskenler, if/for, exit code (cikis kodu) mantigi
- systemd temel: bir servisi nasil baslatip durdurursun (systemctl, journalctl ile log)

### Sanal Ortam ve Bagimlilik Yonetimi (uv Derinlemesine)  `[intermediate/promod]`
_Neden senior:_ 'Bende calisiyordu' (works on my machine) probleminin kaynagi bagimlilik kaosudur. Senior; reproducible (kilitli, tekrar uretilebilir) ortam kurar, lock dosyasinin neden kritik oldugunu bilir, uv ile modern workflow yonetir, transitive (dolayli) bagimliliklari ve cakismalari cozer. 2026'da uv fiili standart oldu.
- Neden sanal ortam? Sistem Python'unu kirletmemek, projeler arasi izolasyon
- venv ve pip'in temelleri: gecmisi bilmek (uv'yi anlamak icin)
- requirements.txt'in sinirlari: neden tek basina yeterli degil (kilitleme yok, transitive belirsiz)
- pyproject.toml: modern Python projesinin merkezi (PEP 517/518/621)
- uv nedir, neden 10-100x hizli (Rust ile yazilmis), Astral ekibi (Ruff'in yapimcilari)
- uv init, uv add, uv remove, uv sync workflow'u
- uv.lock dosyasi: deterministik kurulum, hash dogrulama, neden commit edilir
- uv ile Python surum yonetimi: uv python install, surum pinleme
- Dev vs prod bagimliliklari: optional-dependencies, dependency-groups
- Transitive bagimliliklar ve cakisma cozumu (dependency resolution)
- uv ile araclari calistirma: uvx / uv tool (pipx alternatifi)
- uv build ve uv publish: paketleme ve PyPI'ya yayinlama (Trusted Publishing / OIDC ile)
- Eski projeleri migrate etme: pip/Poetry -> uv gecisi
- Lock dosyasinin CI ve Docker'da rolu (--frozen / --locked)

### 12-Factor App ve Konfigurasyon/Secret Yonetimi  `[intermediate/mixed]`
_Neden senior:_ Uretime tasinabilir uygulama tasariminin anayasasi 12-factor'dur. Senior; config'i koddan ayirir (ortam degiskenleri), secret'i asla repoya koymaz, ayni image'i her ortamda (dev/staging/prod) calistirir. Bu prensipleri bilmemek, deployment'ta tekrar tekrar yanan koprudur.
- 12-Factor App nedir, neden cikti (SaaS uygulamalari icin metodoloji)
- Faktör I-III: Tek codebase, acik bagimliliklar, config'i ortamda (environment) tut
- Faktör IV-VI: Backing services (DB/cache'i kaynak olarak gor), build/release/run ayrimi, stateless process'ler
- Faktör VII-IX: Port binding, concurrency (process ile olcekleme), disposability (hizli baslat/durdur)
- Faktör X-XII: Dev/prod paritesi, loglari event stream olarak gor, admin gorevleri
- Config'i koddan ayirma: neden ayni image dev/staging/prod'da calismali
- Ortam degiskenleri ile config: os.environ, varsayilan deger ve zorunlu deger ayrimi
- python-dotenv ve .env dosyasi: lokal gelistirmede kullanim, .env'in ASLA commit edilmemesi (.gitignore)
- pydantic-settings ile tipli, dogrulanan config (BaseSettings) — senior tercihi
- Secret nedir, config'ten farki: API key, DB sifresi, token
- Secret'i guvenli tutma: secret manager kavrami (AWS Secrets Manager, Vault, GCP Secret Manager) tanitim
- Secret rotation (donusum) ve neden hardcode etmek tehlikeli (git history'de kalir)
- .env.example pattern'i: takimin onboarding'i icin sablon
- 12-factor ihlallerini tespit: lokal dosya yoluna bagimlilik, session'i bellekte tutmak vb.

### Docker Temelleri: Image, Container, Compose  `[intermediate/promod]`
_Neden senior:_ Container 2026'da deployment'in evrensel paketleme birimidir. Senior; Dockerfile yazar, image ile container farkini bilir, katman (layer) cache'ini optimize eder, compose ile cok-servisli ortam (uygulama + DB + cache) ayaga kaldirir. Container bilmeyen Python developer artik 'yari muhendis' sayilir.
- Neden container? VM ile fark, 'bende calisiyordu' probleminin nihai cozumu
- Image vs Container: sablon (image) ve calisan ornek (container) ayrimi
- Docker mimarisi: daemon, client, registry (Docker Hub) iliskisi
- Ilk Dockerfile: FROM, WORKDIR, COPY, RUN, CMD, ENTRYPOINT ne yapar
- Bir Python uygulamasini container'a alma: base image secimi (python:3.12-slim)
- Katman (layer) mantigi: her satir bir katman, cache nasil calisir
- Bagimliliklari once kopyalama optimizasyonu (COPY pyproject.toml once, kod sonra)
- .dockerignore: build context'i kucultme, gizli dosyalari disarida birakma
- Image build, tag, run, exec, logs, ps komutlari
- Volume ve bind mount: veriyi kalici tutma, gelistirmede kod mount etme
- Port mapping (-p) ve container networking temeli
- Ortam degiskenleri container'a gecirme: -e, --env-file (12-factor ile birlesim)
- Docker Compose nedir: cok-servisli stack'i tek YAML ile tanimlama
- compose.yaml ile uygulama + PostgreSQL + Redis ayaga kaldirma, depends_on, healthcheck
- Compose ile servisler arasi DNS (servis adiyla erisim), network izolasyonu

### Docker Ileri: Multi-Stage Build, Image Guvenligi, Optimizasyon  `[advanced/promod]`
_Neden senior:_ Calisan bir Dockerfile ile uretime hazir bir Dockerfile farkli seylerdir. Senior; multi-stage build ile image'i 1GB'tan 180MB'a indirir, non-root user ile calistirir, distroless/hardened base kullanir, image'i tarar (scan), supply-chain riskini azaltir. Bu, hem maliyet hem guvenlik hem de saldiri yuzeyi (attack surface) meselesidir.
- Multi-stage build: build asamasi ile runtime asamasini ayirma (derleyiciler imaja sizmaz)
- uv ile multi-stage: build stage'de uv sync --frozen, runtime'da sadece venv'i kopyala
- Image boyutu neden onemli: 1GB tek-stage vs ~180MB multi-stage (%80+ kucultme)
- Base image secimi: python:3.12 vs slim vs alpine (alpine'in musl/gccc tuzaklari) vs distroless
- Distroless / Chainguard / hardened image: shell yok, package manager yok, saldiri yuzeyi minimal
- Non-root user ile calistirma: USER directive, neden root container tehlikeli (privilege escalation)
- Read-only filesystem, minimal capability, no-new-privileges runtime sertlestirme
- Image katman cache stratejisi: build hizini ve CI suresini dusurme
- Image tarama (scanning): Trivy / Grype ile CVE tespiti, base image guncel tutma
- SBOM (Software Bill of Materials): image icinde ne var, supply-chain seffafligi
- Image imzalama (signing) kavrami: cosign / Sigstore ile provenance
- Secret'i image'a ASLA gomme: build secret (--secret), .dockerignore ile sizinti onleme
- HEALTHCHECK, restart policy, graceful shutdown (SIGTERM'i Python'da yakalama)
- Container registry: image push, tag stratejisi (sha, semver), private registry

### Uygulama Guvenligi: Girdi Dogrulama, Secret, Supply-Chain  `[advanced/mixed]`
_Neden senior:_ Senior; guvenligi sonradan eklenen bir katman degil, tasarimin parcasi olarak gorur. Girdiyi asla guvenmez (injection), secret'i sizdirmaz, bagimlilik zincirini (supply-chain) denetler, SAST/secret-scan'i pipeline'a koyar. Bir veri sizintisi sirketi bitirebilir; bu yuzden senior'dan beklenen 'default guvenli' kod uretmektir.
- Guvenlik dusunce modeli: 'asla girdiye guvenme', en az yetki (least privilege), defense in depth
- OWASP Top 10'un Python'a yansimasi: injection, broken auth, sensitive data exposure vb.
- SQL Injection ve parametreli sorgular: neden string concatenation olum (ORM'in korumasi)
- Girdi dogrulama (input validation): pydantic ile sinirda dogrulama, allowlist > denylist
- Command injection: os.system/subprocess shell=True tehlikesi, shlex ve liste arguman kullanimi
- Deserialization tehlikeleri: pickle/yaml.load neden tehlikeli, guvenli alternatifler
- Path traversal, SSRF, ReDoS gibi yaygin Python tuzaklari
- Sifre/hash: bcrypt/argon2 ile hashleme, neden asla duz metin (plaintext) saklamazsin
- Secret yonetimi derinlemesine: env -> secret manager -> rotation, .env sizintilarini onleme
- Secret scanning: gitleaks / git-secrets, commit oncesi (pre-commit hook) tarama
- Bagimlilik guvenligi (SCA): pip-audit / Safety ile bilinen CVE taramasi
- SAST: Bandit ile Python statik analizi (gold standard), CI'ya entegrasyon
- Supply-chain guvenligi: typosquatting, dependency confusion, lock + hash dogrulama, trusted publishing
- Guvenli loglama: log'a secret/PII sizdirmamak (token, sifre maskeleme)
- Bagimlilik guncelleme stratejisi: Dependabot/Renovate ile otomatik PR, CVE'ye hizli yanit

### CI/CD: GitHub Actions ile Otomatik Test, Build ve Deploy  `[advanced/mixed]`
_Neden senior:_ Senior; her commit'in otomatik test edilip, lint'ten gecip, image build edilip guvenli sekilde deploy edildigi bir pipeline kurar. Manuel deployment hata kaynagidir. CI/CD; kaliteyi ve guveni otomatize eder, ayni zamanda en cok saldiri alan yerlerden biridir (pipeline guvenligi).
- CI/CD nedir: Continuous Integration (surekli entegrasyon) ve Continuous Delivery/Deployment ayrimi
- Neden CI/CD: manuel deploy riski, regresyonu erken yakalama, hizli ve guvenli teslim
- GitHub Actions anatomisi: workflow, job, step, runner, trigger (on: push/pull_request)
- Ilk pipeline: checkout -> uv kur -> uv sync --frozen -> pytest calistir
- Matris (matrix) build: birden cok Python surumunde test (3.11/3.12/3.13)
- Caching: uv/pip cache ile pipeline'i hizlandirma
- Lint + format + type check adimlari: ruff, mypy CI'da zorunlu kapi (gate)
- Kalite kapilari (quality gates): coverage esigi, basarisiz testte deploy engelleme
- Guvenlik adimlari pipeline'da: Bandit (SAST), pip-audit (SCA), gitleaks (secret), Trivy (image)
- Docker image build & push: registry'ye guvenli yayinlama, tag stratejisi
- Secret'lari CI'da yonetme: GitHub Secrets, OIDC ile keysiz cloud erisimi (en iyi pratik)
- Pipeline guvenligi (OWASP CI/CD): pinlenmis action sha'lari, en az yetki GITHUB_TOKEN, fork PR riski
- Deployment stratejileri: rolling, blue-green, canary, rollback mantigi
- Environment'lar ve onay (approval) adimlari: prod'a deploy oncesi manuel kapi
- Trusted Publishing ile PyPI'ya keysiz yayin (kutuphane projeleri icin)

### Observability: Structured Logging, Metrics, Tracing  `[advanced/mixed]`
_Neden senior:_ Uretimde 'neden yavas / neden patladi' sorusuna log'lara bakarak cevap verebilmek senior'in temel becerisidir. Senior; print yerine yapilandirilmis (structured/JSON) log uretir, metrics ile saglik izler, distributed tracing ile istek yolunu takip eder. Gozlemlenebilir olmayan sistem, kor ucustur.
- Neden print yetmez: log seviyeleri, kalicilik, arama, korelasyon ihtiyaci
- Python logging modulu derinlemesine: logger, handler, formatter, level, propagation
- Structured logging (yapilandirilmis log): neden JSON, makinenin okuyabilmesi, alanlarla arama
- structlog ile production-grade logging: context binding, processor zinciri
- Log seviyeleri stratejisi: DEBUG/INFO/WARN/ERROR, prod'da INFO sampling, ERROR %100
- Correlation ID / request ID: bir istegi tum servislerde takip etme
- Hassas veri maskeleme: log'a sifre/token/PII sizdirmama
- Log toplama (aggregation) kavrami: stdout'a yaz, platform topla (12-factor faktör XI)
- Metrics nedir: counter, gauge, histogram; Prometheus modeli ve /metrics endpoint
- Altin sinyaller (golden signals): latency, traffic, errors, saturation (RED/USE metodu)
- Distributed tracing: span, trace, context propagation; neden mikroservislerde sart
- OpenTelemetry (OTel): vendor-bagimsiz standart, log+metric+trace birlestirme
- OTel Python: auto-instrumentation, OTLP exporter, trace-log korelasyonu
- Hata izleme (error tracking): Sentry ile exception yakalama, gruplama, alerting
- Health check ve readiness/liveness probe: orchestrator'in servisi izlemesi
- Alerting temel: ne zaman alarm, alert fatigue'den kacinma

### Python Uygulamasini Paketleme ve Dagitma  `[advanced/mixed]`
_Neden senior:_ Senior; kodu sadece calistirmaz, baskasinin (veya prod sunucunun) tekrar uretilebilir sekilde kurabilecegi bir artefakt (wheel, image, executable) uretir. Paketleme; kutuphane yayinlamaktan CLI dagitmaya, tek-dosya executable'dan container image'a uzanan bir spektrumdur.
- Artefakt (artifact) kavrami: sdist, wheel, container image, executable farklari
- wheel ve sdist: PyPI'nin dagittigi format, build backend (hatchling/setuptools)
- pyproject.toml ile paket metadata: name, version, dependencies, entry points
- Console script / entry point: pip install ile CLI komutu olusturma
- Semantic versioning (semver) ve surum stratejisi, CHANGELOG
- Kutuphane PyPI'ya yayinlama: uv build + uv publish, Trusted Publishing (OIDC)
- TestPyPI ile guvenli prova
- Tek-dosya executable: PyInstaller / shiv / pex ile bagimliliksiz dagitim (ne zaman mantikli)
- CLI uygulamasi paketleme: pipx/uvx ile kullaniciya kurulum
- Uygulama (kutuphane degil) dagitiminda neden container tercih edilir
- ASGI/WSGI uygulamasini production sunucuyla calistirma: gunicorn + uvicorn worker, worker sayisi
- Process manager: container'da neden tini/dumb-init, zombie process sorunu
- Veritabani migration dagitimi: Alembic ile release sirasinda schema gucellme (build/release/run ayrimi)
- Reproducible build: lock + hash ile her ortamda ayni sonuc

### Bulut Temelleri ve Serverless (AWS/GCP Tanitim)  `[expert/promod]`
_Neden senior:_ Senior; uygulamasinin nerede calisacagina karar verebilmeli — bir VM mi, managed container mi, serverless function mi, managed DB mi. Cloud servislerinin maliyet/olceklenme/sorumluluk modellerini bilmek, dogru mimari secimin temelidir. Her detayda uzman olmak sart degil ama haritayi okuyabilmek sart.
- Cloud nedir, neden: CapEx vs OpEx, elastik olceklenme, paylasilan sorumluluk modeli
- IaaS / PaaS / SaaS ayrimi ve nereye ne dustugu
- Compute secenekleri: VM (EC2/Compute Engine) vs container (ECS/Cloud Run) vs serverless (Lambda/Cloud Functions)
- Bir Python API'yi deploy etme yollari: VM'e elle, container servisine, serverless'a karsilastirma
- Serverless mantigi: event-driven, scale-to-zero, cold start, calistirma suresi/maliyet modeli
- Python ile serverless: AWS Lambda handler, paketleme, layer, container-based Lambda
- Managed veritabani: RDS / Cloud SQL — yedekleme, failover, neden self-host etmezsin
- Object storage: S3 / GCS — static dosya, yedek, data lake; presigned URL
- Kuyruk ve mesajlasma kavrami: SQS / Pub/Sub ile asenkron is, decoupling
- Kimlik ve yetki: IAM rolleri, en az yetki, keysiz erisim (OIDC) tekrar
- Ag temeli: VPC, security group, public/private subnet — neden DB private kalir
- Maliyet farkindaligi: cogu surprizin kaynagi (egress, calisik kalan kaynak), izleme
- Infrastructure as Code (IaC) tanitim: Terraform/Pulumi ile altyapiyi kod olarak yonetmek
- Managed Kubernetes tanitim (EKS/GKE): ne zaman gerekir, ne zaman over-engineering
- Mimari secim cercevesi: trafik, olcek, ekip buyuklugu, butce -> dogru compute secimi

### Uctan Uca Uretim Deployment'i (Capstone)  `[expert/promod]`
_Neden senior:_ Tum parcalari (paketleme + container + secret + CI/CD + observability + cloud) birlestirip canli, izlenen, guvenli bir servis ayaga kaldirmak senior'i tanimlayan beceridir. Bu modul, ayri ogrenilen konularin gercek bir uretim sisteminde nasil bir araya geldigini gosteren bitirme projesidir.
- Hedef mimari: FastAPI servisi + PostgreSQL + Redis + arka plan worker (12-factor uyumlu)
- Config ve secret: pydantic-settings + secret manager, .env'siz prod
- Multi-stage uv Dockerfile: kucuk, non-root, taranmis, imzalanmis image
- compose ile lokal prod-paritesi ortam, ardindan cloud'a (Cloud Run/ECS) tasima
- CI/CD pipeline: test + lint + type + SAST + SCA + secret-scan + image-scan + build + deploy
- Migration'i release asamasinda guvenli calistirma (Alembic, zero-downtime dusunce)
- Deployment stratejisi: canary/blue-green, otomatik rollback
- Observability baglama: structured log -> aggregation, /metrics -> Prometheus, OTel trace, Sentry
- Health/liveness/readiness probe ve graceful shutdown (SIGTERM)
- Yuk ve dayaniklilik: worker sayisi, timeout, rate limiting, retry/backoff
- Incident senaryosu: log+trace+metric ile bir uretim hatasini teshis etme
- Maliyet ve scale-to-zero degerlendirmesi, post-mortem (olay sonrasi analiz) kulturu
- Runbook ve dokumantasyon: ekibin servisi isletebilmesi icin operasyonel rehber

**Senior must-know:** Reproducible (kilitli, tekrar-uretilebilir) ortam: uv.lock + hash dogrulama olmadan 'bende calisiyordu' kacinilmaz; 12-Factor: config'i koddan ayirma, secret'i asla repoya koymama, ayni image'i tum ortamlarda calistirma; Multi-stage Docker build + non-root user + minimal/distroless base + image scanning (Trivy/Grype); Secret yonetimi tam zinciri: env -> secret manager -> rotation; secret-scan (gitleaks) commit oncesi; Girdiye asla guvenmeme: parametreli sorgu (SQLi), subprocess shell=True'dan kacinma, pydantic ile sinir dogrulama; Supply-chain guvenligi: pip-audit/Safety (SCA) + Bandit (SAST) + lock/hash + Dependabot/Renovate, hepsi CI'da; CI/CD'yi quality gate olarak kurma: test+lint+mypy+SAST+SCA+image-scan basarisizsa deploy YOK; Pipeline'in kendisini guvenli kilma: pinlenmis action sha, en az yetki GITHUB_TOKEN, OIDC ile keysiz cloud erisimi; Structured (JSON) logging + correlation ID + log'a PII/secret sizdirmama; stdout'a yaz, platform toplasin; Metrics (golden signals: latency/traffic/errors/saturation) + OpenTelemetry ile trace-log korelasyonu; Graceful shutdown (SIGTERM yakalama) + health/liveness/readiness probe + gunicorn/uvicorn worker yapilandirmasi; Deployment stratejileri ve rollback: rolling/blue-green/canary; migration'i release asamasinda guvenli calistirma; Compute secim cercevesi: VM vs managed container vs serverless; maliyet/olcek/sorumluluk modelini okuyabilme

**Çoğu kursun atladığı:** Cogu kurs 'docker run' gosterip biter; multi-stage, non-root, image scanning, layer cache optimizasyonu atlanir; uv.lock / hash dogrulama ve neden CI/Docker'da --frozen kullanildigi anlatilmaz; reproducibility kavrami eksik; 12-Factor adiyla ogretilmez; config'i koddan ayirma ve dev/prod paritesi pratige donusmez; Secret manager (Vault/AWS Secrets Manager) ve secret rotation cogu kursta hic gecmez, .env'de kalinir; Supply-chain guvenligi (typosquatting, dependency confusion, SBOM, image signing/cosign) neredeyse hic islenmez; SAST/SCA/secret-scan araclarinin CI'ya entegrasyonu pratik olarak gosterilmez (Bandit/pip-audit/gitleaks/Trivy); Structured logging cogu kursta 'logging.info' ile yuzeysel gecilir; JSON log, correlation ID, PII maskeleme atlanir; Metrics ve distributed tracing (OpenTelemetry, golden signals) baslangic/orta kurslarda tamamen yok; Graceful shutdown (SIGTERM), health/readiness/liveness probe, gunicorn worker tuning gibi prod gerceklikleri atlanir; Pipeline guvenligi (OWASP CI/CD): action sha pinleme, OIDC keysiz erisim, fork PR riski hic konusulmaz; Deployment stratejileri (blue-green/canary) ve zero-downtime DB migration teorik kalir, uygulanmaz; Linux/shell ve systemd/journalctl temelleri varsayilir; uretim debug'i (tail -f log, lsof, kill) ogretilmez; Maliyet farkindaligi (egress, scale-to-zero, calisik kaynak) ve compute secim cercevesi cogu mufredatta yok; Cloud kismi ya hic ya da tek bir provider'a kilitli anlatilir; IaaS/PaaS/serverless secim mantigi verilmez

---
## Eszamanlilik (Concurrency) ve Performans

**Özet:** Bir senior Python muhendisinin bu domaindeki temel ayirici becerisi, bir problemi dogru tanimlayip (I/O-bound mu CPU-bound mu) DOGRU eszamanlilik modelini secebilmektir: threading, multiprocessing, asyncio veya concurrent.futures. Junior'dan senior'u ayiran kritik nokta GIL'i (Global Interpreter Lock) gercekten anlamak: CPython'da threading'in CPU-bound is icin GERCEK paralellik vermedigini, sadece I/O bekleme sirasinda fayda sagladigini bilmek. Senior, "Python threading hizlandirir" demek yerine ne tur is icin uygun oldugunu nitelemek zorundadir. asyncio tarafinda yuzeysel "async/await yazmak" yetmez; event loop'un nasil calistigini, coroutine/task/future ayrimini, structured concurrency'yi (TaskGroup, timeout, cancellation), CancelledError'in yutulmamasi gerektigini, async context manager/iterator'lari ve aiohttp/httpx/asyncpg ile production pattern'lerini (connection pooling, semaphore ile rate limiting, backpressure) bilmek gerekir. Performans tarafinda senior, optimizasyondan ONCE olcer: cProfile, py-spy, scalene, line_profiler, memray/tracemalloc ile hotspot bulur, big-O farkindaligi ve vectorization (numpy/pandas/Polars) ile algoritmik kazanc saglar, gerektiginde Cython/numba/PyPy ile native hiza ciktigini bilir. 2026 itibariyle free-threading (3.13t deneysel, 3.14 ile destekli ama default degil) ve JIT (PEP 744) gercekligini, single-thread cezasini ve C-extension uyumlulugunu takip eder. Bu domain agirlikli olarak PRO MOD (yerel kurulum) gerektirir cunku tarayicidaki Pyodide WASM tek-thread'dir; gercek thread/process/free-threading deneyimi yerel CPython ister.

### Eszamanlilik Temelleri: Concurrency vs Parallelism vs Async  `[intermediate/mixed]`
_Neden senior:_ Senior, bir is yukunu dogru siniflandiramadan (I/O-bound mu CPU-bound mu) yanlis araci secip sistemi yavaslatabilir. Bu modul tum domainin karar agacinin temelini atar; kavramlar netlesmeden ileri modullerdeki secimler ezbere kalir.
- Concurrency (eszamanlilik = ayni anda ilerleme) ile Parallelism (paralellik = ayni anda calisma) arasindaki fark
- I/O-bound vs CPU-bound is yukunu teshis etme: somut ornekler (API cagrisi vs matris carpimi)
- Blocking (engelleyici) vs non-blocking (engellemeyen) operasyonlar nedir
- Preemptive (isletim sistemi keser) vs cooperative (gorev kendi birakir) scheduling
- Latency (gecikme) vs throughput (is gecisi) kavramlari ve hangisini optimize ediyoruz
- Yarismaci durum (race condition), deadlock, livelock, starvation kavramlarina giris
- Hangi problem hangi modele: threading / multiprocessing / asyncio / concurrent.futures karar tablosu (senior cheat sheet)
- Amdahl yasasi: paralellestirmenin teorik siniri ve seri kismin onemi

### GIL Gercekligi: Global Interpreter Lock'u Derinlemesine Anlamak  `[advanced/promod]`
_Neden senior:_ GIL'i nitelemeden konusmak junior'i ele verir; mulakatlarda 'Python threading' deyip is tipini belirtmemek senior adayini eler. Senior, GIL'in NE zaman serbest birakildigini (I/O, C-extension) ve neden CPU-bound thread'in olceklenmedigini mekanik olarak aciklayabilmelidir.
- GIL nedir, neden var (referans sayim/bellek guvenligi ve CPython'in tarihsel basitligi)
- GIL ne zaman serbest birakilir: I/O cagrilari, time.sleep, C-extension (numpy) icinde
- Neden CPU-bound multithreading CPython'da hizlanmaz: somut benchmark ile gosterim
- Bytecode ve GIL: switch interval (sys.getswitchinterval) ve thread anahtarlamasi
- GIL'in yarismaci durumlari TAM cozmedigi: atomik olmayan islemler ve yine de kilit gerektigi durumlar
- C-extension'larin GIL'i nasil birakip gercek paralellik sagladigi (numpy, lxml ornegi)
- GIL etrafindan dolasma stratejileri: multiprocessing, C-extension, async, subinterpreters (PEP 734)
- Yaygin yanlis anlamalar ve mulakat tuzaklari

### threading Modulu ve Thread Senkronizasyonu  `[advanced/promod]`
_Neden senior:_ I/O-bound paralellik ve mevcut bloklayan kutuphanelerle calisirken thread kacinilmazdir. Senior, paylasilan durumu guvenli yonetmeyi (lock, deadlock onleme) bilmeden production'da sessiz veri bozulmasi/kilitlenme uretir. Pyodide tek-thread oldugu icin bu PRO MOD gerektirir.
- threading.Thread olusturma, start/join, daemon thread'ler
- Paylasilan durum ve yarismaci durum: somut bozulma demosu
- Lock, RLock (reentrant kilit) ve neden gerekli
- Deadlock olusumu, kilit siralamasi ve onleme stratejileri
- Semaphore, Event, Condition, Barrier senkronizasyon primitifleri
- queue.Queue ile thread-safe uretici-tuketici (producer-consumer) deseni
- thread-local storage (threading.local) ne zaman gerekir
- ThreadPoolExecutor ile thread havuzu yonetimi ve neden ham Thread'den iyi
- GIL nedeniyle threading'in SADECE I/O-bound'da kazandiginin pratik dogrulamasi

### multiprocessing ile Gercek Paralellik  `[advanced/promod]`
_Neden senior:_ CPU-bound is yukunu olceklemenin temel yolu cok-surecdir. Senior, pickle/spawn/fork tuzaklarini, IPC maliyetini ve shared memory'yi bilmeden ya deadlock yasar ya da surecler arasi veri kopyalama yuzunden hic hizlanma goremez. Bu konular cogu kursta yuzeysel gecilir.
- Process vs Thread: ayri bellek alani ve neden GIL'i asar
- Process, Pool ve ProcessPoolExecutor ile cok-surecli is dagitimi
- Start metotlari: fork vs spawn vs forkserver - platform farklari ve neden onemli
- fork + thread/BLAS deadlock tuzagi ve neden spawn guvenli
- pickle sinirlari: hangi nesneler serilesemez, lambda/closure tuzaklari
- if __name__ == '__main__' korumasinin neden ZORUNLU oldugu (sonsuz surec uretimi)
- Surecler arasi iletisim (IPC): Queue, Pipe ve maliyetleri
- Paylasilan bellek: Value, Array, multiprocessing.shared_memory (buyuk numpy dizileri icin)
- Manager nesneleri ve ne zaman gerekir
- ProcessPoolExecutor deadlock senaryolari ve loky/joblib alternatifleri
- Pickle/IPC maliyeti vs hesaplama kazanci: ne zaman multiprocessing zarar verir

### concurrent.futures: Birlesik Yuksek-Seviye Eszamanlilik API'si  `[intermediate/promod]`
_Neden senior:_ Senior, dusuk seviye Thread/Process yerine cogu zaman Executor soyutlamasini kullanir cunku hata yayilimi, sonuc toplama ve havuz yonetimi daha guvenlidir. Future'lari ve as_completed'i bilmek temiz eszamanli kod yazmanin anahtaridir.
- Executor soyutlamasi: ThreadPoolExecutor vs ProcessPoolExecutor tek arayuzde
- submit() ve Future nesneleri: result(), exception(), done(), cancel()
- map() ile toplu islem ve sirali sonuc
- as_completed() ile ilk biteni isleme ve ilerleme gosterimi
- wait() ve FIRST_COMPLETED / ALL_COMPLETED kosullari
- Executor icinde olusan exception'larin nasil yayildigi ve yakalanmasi
- max_workers dogru ayari: I/O icin yuksek, CPU icin cekirdek sayisi
- Executor icinden Executor cagirma deadlock tuzagi
- with blogu ile dogru kaynak temizligi (shutdown)

### async/await ve asyncio Temelleri  `[advanced/promod]`
_Neden senior:_ Modern Python I/O-bound servislerin (FastAPI, mikroservis, web scraping) belkemigi asyncio'dur. Senior, 'sadece async yazmak' degil, coroutine/task/future ayrimini ve bloklayan kodun event loop'u nasil dondurdugunu bilmeden tum servisi yavaslatir.
- Coroutine nedir: async def, await ve normal fonksiyondan farki
- asyncio.run() ve giris noktasi yonetimi
- Coroutine vs Task vs Future: net ayrim (en cok karistirilan konu)
- asyncio.create_task() ile gercek eszamanlilik vs sadece await (sira sira calisma tuzagi)
- await edilebilir (awaitable) nesneler kavrami
- Bloklayan cagrinin (time.sleep, requests) event loop'u dondurmesi ve asyncio.sleep farki
- loop.run_in_executor ile bloklayan kodu thread havuzuna tasima (to_thread)
- asyncio.gather ile coklu coroutine'i bekleme ve return_exceptions
- Ortak hata: coroutine'i await etmeyi unutmak ve 'never awaited' uyarisi

### Event Loop Internals: asyncio Nasil Calisir  `[expert/promod]`
_Neden senior:_ Senior'u uzmandan ayiran sey, event loop'un selector tabanli mekanizmasini ve coroutine'lerin nasil suspend/resume edildigini anlamaktir. Bu olmadan zor async bug'larini (yavaslama, takilma, cancellation kaybi) teshis edilemez.
- Event loop'un is dongusu: ready queue, scheduled callbacks, I/O selector (epoll/kqueue)
- Coroutine'lerin await noktasinda nasil suspend/resume oldugu (generator send mekanigi)
- loop.call_soon, call_later, call_at zamanlama primitifleri
- Selector ve I/O multiplexing: tek thread'de binlerce baglanti nasil yonetilir
- Neden tek bloklayan CPU islemi tum loop'u dondurur (cooperative scheduling)
- uvloop ile event loop degisimi ve performans kazanci
- Debug modu (PYTHONASYNCIODEBUG) ve yavas callback tespiti
- Thread'den event loop'a guvenli erisim: run_coroutine_threadsafe, call_soon_threadsafe
- asyncio.get_running_loop vs get_event_loop ve deprecation gercekleri

### Structured Concurrency: TaskGroup, Cancellation, Timeout  `[expert/promod]`
_Neden senior:_ Python 3.11+ ile gelen structured concurrency, zombie task'lari ve yutulan hatalari onler. Senior, TaskGroup'u gather yerine tercih etmeyi, CancelledError'in YUTULMAMASI gerektigini bilmeden production'da sessiz kaynak sizintilari ve takiliklar uretir. Cogu kurs hala sadece gather ogretir.
- Structured concurrency felsefesi: gorevler kapsami asamaz (Trio nursery mirasi)
- asyncio.TaskGroup (3.11+) ile guvenli gorev gruplama ve neden gather'dan ustun
- Bir gorev hata verince digerlerinin otomatik iptali (gather'da olmaz)
- ExceptionGroup ve except* ile coklu hata yakalama (3.11+)
- asyncio.timeout() ve timeout_at() context manager'lari (3.11+)
- wait_for ile zaman asimi ve farklari
- Task iptali: cancel(), CancelledError ve neden ASLA sessizce yutulmamali
- Shielding: asyncio.shield ile kritik islemleri iptalden koruma
- Cleanup: finally blogunda async cleanup ve iptal sirasinda dogru kaynak birakma
- gather vs TaskGroup vs as_completed: hangisi ne zaman

### Async Context Managers, Iterators ve Generators  `[advanced/promod]`
_Neden senior:_ Async kaynak yonetimi (DB baglantisi, HTTP session, dosya) async with ister; akan veri (streaming) async for/async generator ister. Senior bunlari bilmeden baglanti sizintisi ve backpressure'siz bellek patlamasi yasar.
- async with ve __aenter__/__aexit__ protokolu
- Neden DB/HTTP/dosya kaynaklari async context manager ister (guvenli kapanis)
- async for ve __aiter__/__anext__ asenkron iterator protokolu
- Async generator (async def + yield) ile streaming veri uretimi
- Async comprehension: [x async for x in ...] kullanimlari
- contextlib.asynccontextmanager ile kolay async CM yazimi
- Async generator'larda backpressure ve dogru kapanis (aclose)
- Async iterator ile sayfalanmis API verisini tuketme deseni

### Async Ekosistemi: aiohttp, httpx, asyncpg ve Production Pattern'leri  `[expert/promod]`
_Neden senior:_ Teorik asyncio bilgisi production'da yetmez. Senior, connection pooling, semaphore ile rate limiting, retry/backoff ve backpressure'i bilerek dis servisleri olceklenebilir ve dayanikli sekilde cagirir. Tek client instance vs cogaltma gibi tuzaklar gercek maliyet yaratir.
- httpx async client: tek global/scoped client ve neden cogaltmak pooling'i bozar
- aiohttp ClientSession yasam dongusu ve baglanti havuzu
- asyncpg connection pool (create_pool) ile yuksek-throughput DB erisimi
- asyncio.Semaphore ile es zamanli istek limitini kontrol etme (rate limiting)
- Backpressure: sinirsiz queue'nun servisi kendi kendine DOS etmesi ve sinirli kapasite
- Retry, exponential backoff ve timeout ile dayaniklilik (resilience)
- Coklu dis cagriyi TaskGroup + Semaphore ile guvenli paralel calistirma
- Bloklayan kutuphaneleri (senkron driver) async dunyaya kopruleme
- anyio ve Trio'ya genel bakis: asyncio ustu tasinabilir structured concurrency
- Async kod test etme: pytest-asyncio ve sahte (mock) async cagrilar

### Senkron vs Async: Mimari Karar ve Sinirlar  `[advanced/mixed]`
_Neden senior:_ Her seyi async yapmak bir hatadir. Senior, async'in ne zaman karmasiklik kattigini ve fayda saglamadigini, 'function coloring' problemini ve CPU-bound iste async'in ise yaramadigini bilerek dogru mimariyi secer.
- Async ne zaman KAZANDIRIR: yuksek es zamanlilik, I/O-bound, cok sayida bekleyen baglanti
- Async ne zaman KAYBETTIRIR: CPU-bound is, basit script, dusuk es zamanlilik
- 'Function coloring' problemi: async'in tum cagri zincirini ele gecirmesi
- Sync kod tabaninda async'i kademeli benimseme stratejileri
- Thread havuzu vs async event loop: ayni I/O probleminde karsilastirma
- FastAPI'de def vs async def endpoint secimi ve thread havuzu davranisi
- Hibrit: async I/O + ProcessPool ile CPU-bound isi disari atma
- Olcekleme kararlari: tek surec async vs cok surec (gunicorn/uvicorn worker sayisi)

### Profiling: Olcmeden Optimize Etme  `[advanced/mixed]`
_Neden senior:_ Senior'in birinci kurali: tahmin etme, olc. Yanlis yerde optimizasyon zaman kaybi ve bug kaynagidir. cProfile/py-spy/scalene ile gercek hotspot bulmadan yapilan her hizlandirma korlemesinedir.
- Optimizasyondan once olcum felsefesi: '%80 zaman %20 kodda' (premature optimization tuzagi)
- timeit ile mikro-benchmark ve tuzaklari (isinma, sapma)
- cProfile ve pstats ile fonksiyon seviyesi profilleme
- Cikti yorumlama: tottime vs cumtime, cagri sayisi
- snakeviz/gprof2dot ile gorsel cagri grafigi
- line_profiler ile satir-satir darbogaz bulma
- py-spy ile CALISAN production surecini durdurmadan profilleme (sampling profiler)
- scalene ile Python vs native zaman ayrimi ve CPU/GPU/bellek birlikte
- Profiling overhead farkindaligi: deterministic vs sampling profiler farki
- Flame graph okuma ve hotspot onceliklendirme (sadece ilk 1-3'u optimize et)

### Algoritmik Verimlilik ve Big-O Farkindaligi  `[intermediate/browser]`
_Neden senior:_ En buyuk performans kazanci genellikle daha hizli donanim degil, daha iyi algoritmadir. Senior, yanlis veri yapisi secimi (list'te 'in' aramasi vs set) ile O(n) yerine O(1) elde edemedigini fark eder. Pyodide tarayicida calistigi icin tamamen browser modunda ogretilebilir.
- Big-O notasyonu: zaman ve bellek karmasikligi sezgisi
- Python veri yapilarinin karmasikligi: list, dict, set, deque islemleri tablosu
- list'te uyelik testi O(n) vs set/dict O(1): pratik fark demosu
- Yanlis veri yapisi seciminin gizli maliyeti (somut benchmark)
- collections: deque, Counter, defaultdict ile algoritmik kazanc
- String birlestirme tuzagi: + ile O(n^2) vs join O(n)
- Gereksiz kopyalama ve in-place islem farki
- Amortized complexity: list.append neden ortalama O(1)
- Bellek-zaman takasi (caching/memoization, functools.lru_cache)

### Bellek Profili ve Yonetimi  `[advanced/mixed]`
_Neden senior:_ Production'da en sik gorulen olum sebebi OOM (bellek tukenmesi) ve yavas sizintidir. Senior, refcount/GC mekanigini, dongusel referanslari ve buyuk veride bellek profillemeyi bilmeden olceklenemez. Cogu kurs CPU'ya odaklanir, bellegi atlar.
- CPython bellek modeli: referans sayim (reference counting) ve cikme zamani
- Dongusel referans (cyclic reference) ve cop toplayici (garbage collector) gerekliligi
- gc modulu: generational GC, gc.collect, gc.disable ne zaman
- sys.getsizeof tuzaklari ve gercek bellek olcumu
- tracemalloc ile dosya/satir bazli tahsis ve tepe (peak) bellek
- memray ile yuksek-cozunurluklu bellek profilleme ve flame graph
- Bellek sizintisi tespiti: artan refcount ve tutulan referanslar
- __slots__ ile nesne basina bellek azaltma
- Generator/iterator ile lazy degerlendirme: buyuk veriyi belege sigdirmadan isleme
- Buyuk veri: chunk'lama, bellek esleme (memory-mapped, np.memmap) ve out-of-core

### Vectorization ve Native Hizlandirma: numpy, Cython, numba, PyPy  `[expert/promod]`
_Neden senior:_ Saf Python dongusunun yavasligini asmanin yolu ya vectorization ya da derlemedir. Senior, hangi durumda numpy/Polars vectorization, hangi durumda numba/Cython, hangi durumda PyPy'nin dogru oldugunu bilerek 10-100x hizlanma saglar. Bu konular cogu kursta hic gecmez.
- Saf Python dongusu neden yavas (yorumlama + dinamik tip + nesne overhead)
- numpy vectorization: dongusuz dizi islemleri ve C seviyesi hiz
- Broadcasting ve ufunc'larla dongu eliminasyonu
- Polars ve pandas: vektorlu sutun islemleri ve apply tuzagi
- numba @jit/@njit: JIT derleme ile sayisal kodu makine koduna cevirme
- numba ile paralel (prange) ve nogil cikti
- Cython: tip belirterek Python'i C'ye derleme, .pyx ve cdef
- Cython ile GIL birakip gercek paralellik (nogil bloklar)
- PyPy: alternatif yorumlayici ve tracing JIT ile saf-Python hizlandirma
- Hangi arac ne zaman: vectorize edilebilir mi, sayisal mi, C-extension uyumu var mi karar agaci
- ctypes/cffi ile mevcut C kutuphanelerini cagirma farkindaligi

### Gelecek: Free-Threading (3.13/3.14) ve JIT  `[expert/promod]`
_Neden senior:_ 2026 itibariyle Python'in eszamanlilik gercekligi degisiyor. Senior, free-threaded build'in (3.13t deneysel, 3.14 destekli) NE getirdigini ve NE gibi tuzaklari (single-thread cezasi, C-extension uyumu, yeniden ortaya cikan thread-safety sorunlari) oldugunu bilmeli; ekip teknoloji kararlarinda yon gostermelidir.
- PEP 703: free-threading (GIL'siz CPython) nedir ve neden geldi
- 3.13t deneysel build vs 3.14 destekli (ama default olmayan) durum
- Free-threaded modda gercek thread paralelligi: CPU-bound icin olcekleme (3.14t ~3x@4 thread)
- Single-thread performans cezasi: 3.13t ~%40, 3.14 ile ~%5-10'a iniyor
- C-extension uyumlulugu: uyumsuz extension'in GIL'i sessizce yeniden acmasi
- Free-threading'de yeniden onem kazanan thread-safety: lock'lar artik gercekten kritik
- PEP 744: JIT derleyici (tier-2/copy-and-patch) durumu ve beklentiler
- PEP 734: subinterpreters ile GIL'siz izolasyon alternatifi
- Specializing adaptive interpreter (PEP 659) ve genel hiz kazanimlari
- Teknoloji secimi: bugun free-threading'e gecmeli mi? Risk/fayda degerlendirmesi

### Olcekleme ve Performans Kararlari (Capstone)  `[expert/promod]`
_Neden senior:_ Senior'in nihai degeri tek bir araci bilmek degil, tum domaini birlestirip mimari karar verebilmektir: olc, darbogazi bul, dogru eszamanlilik/hizlandirma aracini sec, dogrula. Bu modul tum modulleri gercek bir projede sentezler.
- Performans muhendisligi dongusu: olc -> hipotez -> degistir -> dogrula -> tekrarla
- Darbogaz siniflama: CPU-bound mu, I/O-bound mu, bellek-bound mu, network-bound mu
- Karar matrisi: ayni problemi threading/multiprocessing/asyncio/vectorize ile cozup kiyaslama
- Web servis olcekleme: async worker'lar, process worker sayisi, yatay olcekleme
- Veri pipeline olcekleme: chunk + ProcessPool + numpy/Polars vectorization birlestirme
- Caching katmanlari: lru_cache, Redis, hesaplama vs bellek takasi
- Maliyet farkindaligi: profiling ile cloud maliyetini/latency'yi dusurme (gercek senior etkisi)
- Regresyon onleme: benchmark'lari CI'ya baglamak (pytest-benchmark)
- Gercek vaka calismasi: yavas bir scraper/ML pipeline'i bastan optimize etme

**Senior must-know:** GIL'i nitelemeden konusmamak: CPython threading CPU-bound iste GERCEK paralellik vermez, sadece I/O bekleme/C-extension sirasinda fayda saglar; Problemi dogru siniflandirip (I/O-bound -> asyncio/threading, CPU-bound -> multiprocessing/native) dogru araci secmek; Coroutine vs Task vs Future ayrimini ve create_task olmadan ardisik await'in eszamanlilik vermedigini bilmek; Structured concurrency: TaskGroup'u gather'a tercih etmek, CancelledError'i ASLA sessizce yutmamak, timeout/shield kullanmak; Bloklayan kodun (time.sleep, requests, agir CPU) event loop'u tum servis icin dondurdugunu ve to_thread/executor ile cozulecegini bilmek; multiprocessing'de pickle/spawn-fork/__main__ korumasi tuzaklari ve IPC maliyetinin hizlanmayi yiyebilecegi; Optimizasyondan ONCE olcmek: cProfile/py-spy/scalene ile hotspot bulmadan optimize etmemek; Big-O ve veri yapisi secimi: list'te 'in' O(n) vs set/dict O(1); en buyuk kazanc genelde algoritmadan gelir; Bellek profili: refcount + GC, tracemalloc/memray, generator ile lazy isleme, OOM ve sizinti teshisi; Vectorization (numpy/Polars) ve native hizlandirma (numba/Cython/PyPy) arasinda dogru secim; Free-threading (3.13t/3.14) ve JIT gercekligi: single-thread cezasi, C-extension uyumu, yeniden kritiklesen thread-safety; Async ekosisteminde production pattern'leri: tek client/pool, Semaphore ile rate limit, backpressure, retry/backoff

**Çoğu kursun atladığı:** GIL'in NE zaman serbest birakildigini (I/O, C-extension) ve neden CPU-bound thread'in olceklenmedigini mekanik olarak aciklamamak; cogu kurs 'GIL var, threading kotu' deyip gecer; Sadece asyncio.gather ogretip structured concurrency'yi (TaskGroup, timeout, ExceptionGroup, except*) atlamak - 3.11+ ile bu artik standart; CancelledError'in ozel oldugunu ve yutulmamasi gerektigini, iptal sirasinda cleanup'i ogretmemek; Event loop internals'i (selector, suspend/resume, cooperative scheduling) atlayip async'i 'sihir' olarak birakmak; Async context manager / async iterator / async generator'i ve backpressure'i hic gecmemek; multiprocessing'i 'Pool().map' ile yuzeysel gecip pickle sinirlari, spawn/fork deadlock, IPC maliyeti, shared_memory'i atlamak; Profiling'i hic ogretmemek veya sadece cProfile ile birakip py-spy (production sampling), scalene, line_profiler, memray'i atlamak; Bellek tarafini tamamen ihmal etmek: refcount/GC, tracemalloc/memray, __slots__, OOM/sizinti teshisi; Big-O ile veri yapisi secimini performansa baglamamak (list vs set/dict uyelik testi gibi pratik kazanclar); Cython/numba/PyPy/vectorization'i hic gecmemek veya 'numpy hizli' deyip neden/nasil oldugunu aciklamamak; 2026 gercegini (free-threading 3.13t/3.14, JIT PEP 744, subinterpreters PEP 734) hic anmamak - mufredatlar eskimis kaliyor; Async ekosisteminin production gerceklerini (connection pooling, tek client, Semaphore rate limit, retry/backoff, anyio/trio) atlayip sadece oyuncak ornekler vermek; 'Her seyi async yap' antipattern'ini ve function coloring problemini, senkron vs async mimari kararini tartismamak; Async kod testini (pytest-asyncio) ve benchmark regresyonunu (pytest-benchmark, CI) gormezden gelmek

---
## WEB + API + BACKEND (Python) — HTTP/REST, FastAPI, Flask, Django/DRF, GraphQL, WebSocket, auth, caching, background jobs, web guvenligi, deployment

**Özet:** Bir senior backend Python muhendisinden beklenen, "endpoint yazmak"in cok otesinde bir yetkinlik setidir: HTTP/REST'i protokol seviyesinde anlamak, async I/O modelini (event loop, blocking'in tehlikesi) icsellestirmek, FastAPI'yi production'da dogru kurgulamak (dependency injection, Pydantic v2, lifespan, katmanli mimari), guvenligi OWASP API Top 10 ve OWASP Web Top 10 cercevesinde tasarima gomuk dusunmek, kimlik/yetki sistemlerini (OAuth2 flows, JWT yasam dongusu, session, RBAC/BOLA) hatasiz kurmak, veri katmanini (ORM N+1, indeksler, migration, transaction izolasyonu) optimize etmek, olceklenebilirligi (caching/Redis, rate limiting, Celery background jobs, horizontal scaling) saglamak ve hepsini gozlemlenebilir/dagitilabilir hale getirmek (gunicorn/uvicorn, Docker, nginx, structured logging, metrics). Bu uygulama tarayici-tabanli (Pyodide) oldugu icin saf protokol/REST/guvenlik/Pydantic/SQL mantigi BROWSER modunda ogretilebilir; canli sunucu, kalici DB, Celery, Docker ve async sunucu calistirmak PRO MOD gerektirir. Senior olcusu: "calisan kod" degil, "yuk altinda guvenli, bakimi yapilabilir, test edilebilir ve gozlemlenebilir sistem" uretebilmektir.

### HTTP ve Web Temelleri — Protokolu Gercekten Anlamak  `[beginner/browser]`
_Neden senior:_ Cogu junior 'request gonderdim cevap geldi' der ama senior; status kodlarini, header semantigini, idempotency'yi, cache header'larini ve connection yasam dongusunu bilir cunku bir bug'in nedeni cogu zaman protokol seviyesindedir (yanlis 200 donen hatali endpoint, eksik Cache-Control, CORS preflight).
- Istemci-sunucu modeli, request/response yasam dongusu (sade benzetmeyle)
- URL anatomisi: scheme, host, path, query string, fragment
- HTTP metodlari: GET/POST/PUT/PATCH/DELETE ve semantik farklari
- Idempotency (ayni istegin tekrari yan etki yaratmamasi) ve safe metodlar
- Status kodlari aileleri: 2xx/3xx/4xx/5xx ve dogru kullanim (201 vs 200, 401 vs 403, 422)
- Header'lar: Content-Type, Accept, Authorization, User-Agent, custom header'lar
- Request/response body: JSON, form-urlencoded, multipart/form-data
- HTTP/1.1 vs HTTP/2 vs HTTP/3 (kavramsal: multiplexing, head-of-line blocking)
- TLS/HTTPS nedir, handshake mantigi, neden her sey sifreli olmali
- Cookies, session vs stateless, SameSite
- CORS (Cross-Origin Resource Sharing): preflight, neden tarayici engeller, dogru ayar
- Caching header'lari: Cache-Control, ETag, Last-Modified, 304 Not Modified
- requests / httpx ile elle istek atip ham response'u incelemek (browser'da httpx)

### REST API Tasarimi ve Olgunluk  `[intermediate/browser]`
_Neden senior:_ Senior, API'yi 'database'in CRUD aynasi' olarak degil bir sozlesme (contract) olarak tasarlar. Kaynak modelleme, versiyonlama, hata sozlesmesi ve sayfalama gibi kararlar bir kez yanlis verilince binlerce istemciyi kirar; bu yuzden tasarim disiplini juniordan ayiran en net cizgidir.
- Kaynak (resource) odakli dusunme: isim mi fiil mi, collection vs item URL'leri
- Richardson Maturity Model (REST olgunluk seviyeleri) ve HATEOAS kavrami
- Dogru metod/status eslemesi ve hata yaniti sozlesmesi (RFC 7807 / problem+json)
- Sayfalama desenleri: offset/limit vs cursor-based (neden cursor olcekte sart)
- Filtreleme, siralama, alan secimi (sparse fieldsets) tasarimi
- API versiyonlama: URL path, header, media type — trade-off'lar
- Idempotency key ile guvenli POST tekrarlari (odeme senaryosu)
- Bulk islemler, partial update (PATCH) ve JSON Merge/Patch
- OpenAPI/Swagger ile sozlesme-onceligi (contract-first) tasarim
- API tasarim antipattern'leri (chatty API, over/under-fetching, leaky abstraction)
- Geriye uyumluluk (backward compatibility) ve deprecation politikasi
- Rate limit ve quota'nin tasarima dahil edilmesi

### Pydantic v2 ile Veri Dogrulama ve Modelleme (Senior Seviye)  `[intermediate/browser]`
_Neden senior:_ FastAPI'nin kalbi Pydantic'tir; senior, validasyonu 'tip kontrolu' degil sistemin guvenlik ve dogruluk sinir cizgisi olarak gorur. Mass-assignment'i (BOPLA/OWASP API3) onlemek, request/response semalarini ayirmak ve custom validator'lar yazmak ancak Pydantic'i derin bilenin yapabildigi seylerdir.
- Pydantic v1 vs v2 farklari ve Rust core ile performans
- BaseModel, field tipleri, Optional, default, default_factory
- Field() ile kisitlar (min/max, regex, alias), constr/conint vb.
- field_validator ve model_validator (before/after mode)
- Computed field, serialization_alias, model_dump / model_dump_json
- Request semasi vs Response semasi ayrimi (neden ayni model kullanilmaz)
- Mass-assignment / over-posting saldirisini semayla onleme (BOPLA)
- Nested model'ler, liste/dict alanlar, discriminated unions
- pydantic-settings ile config/secret yonetimi (12-factor)
- Custom tipler, Annotated, BeforeValidator/AfterValidator
- Strict vs lax mod, coercion (tip zorlamasi) tuzaklari
- Hata mesajlarini sozlesmeye uygun bicimlendirme

### Async/Await ve Python Eszamanlilik Modeli  `[advanced/browser]`
_Neden senior:_ FastAPI async-first'tir ama en sik production cokmesi async endpoint icinde blocking cagri yapmaktir (event loop'u kilitler). Senior, asyncio event loop'unu, GIL'i, concurrency vs parallelism farkini ve nereye async/threadpool/process koyacagini bilir; bu bilgi olmadan async kod yazmak tehlikelidir.
- Concurrency vs parallelism, I/O-bound vs CPU-bound ayrimi
- GIL (Global Interpreter Lock) nedir, neyi engeller, neyi engellemez
- Event loop nasil calisir: coroutine, await noktasi, scheduling
- async def / await, awaitable nesneler, coroutine yasam dongusu
- asyncio.gather, create_task, TaskGroup, timeout, cancellation
- Blocking cagriyi tespit etmek ve run_in_executor / threadpool'a tasimak
- async ile sync kutuphane karistirmanin tehlikesi (event loop blokaji)
- asyncio.Queue, semaphore ile concurrency limiti
- async context manager (async with) ve async generator (async for)
- httpx.AsyncClient ile paralel dis API cagrilari
- Yapisal eszamanlilik (structured concurrency) ve hata yayilimi
- anyio kavrami ve FastAPI'nin sync endpoint'leri threadpool'da calistirmasi

### FastAPI Derinlemesine — Production'a Hazir API  `[advanced/mixed]`
_Neden senior:_ FastAPI'yi 'tutorial seviyesinde' herkes yazar; senior, dependency injection ile katmanli mimari kurar, lifespan ile kaynak yonetir, dogru status/response_model dondurur ve hata yonetimini merkezi yapar. Tek dosyalik main.py'den modul-bazli production yapisina gecis senior farkidir. (Saf mantik browser'da; canli sunucu PRO MOD.)
- Path/query/body parametreleri, response_model, status_code dogru kullanimi
- Dependency Injection (Depends): ortak baglilliklar, chaining, caching
- Annotated ile dependency tipleme (modern desen)
- DB session, current_user gibi bagimliliklari yield ile yonetmek
- APIRouter ile modul-bazli (domain-driven) proje yapisi
- Lifespan context manager: startup/shutdown'da DB pool, Redis baglatma
- Middleware yazma: request ID, timing, logging, error envelope
- Exception handler'lar: custom exception -> tutarli hata yaniti
- BackgroundTasks vs gercek task queue (ne zaman hangisi)
- Dosya yukleme, streaming response, server-sent events
- Settings/config yonetimi (pydantic-settings, env'e gore ortam)
- Tek dosyadan production proje yapisina refactor (routers/services/repositories)
- OpenAPI ozellestirme, tag, ornek (example) ve dokumantasyon

### Kimlik Dogrulama ve Yetkilendirme (Auth) — Derin  `[advanced/mixed]`
_Neden senior:_ Auth, en cok hatanin ve en cok guvenlik acigi'nin oldugu alandir (OWASP API1/API2: BOLA ve Broken Authentication). Senior; OAuth2 flow'larini, JWT yasam dongusunu (imza, exp, revocation), refresh token rotation'i ve object/function-level yetkilendirme farkini hatasiz bilir. Bunu yanlis yapmak tum sistemi acar.
- AuthN (kimlik) vs AuthZ (yetki) kavram ayrimi
- Session-based auth: cookie, server-side session, CSRF iliskisi
- Token-based auth ve stateless mimari mantigi
- JWT anatomisi: header/payload/signature, HS256 vs RS256
- JWT tuzaklari: exp dogrulamamak, alg:none, secret sizmasi, revocation problemi
- Access token + refresh token, refresh token rotation ve reuse detection
- OAuth2 flow'lari: Authorization Code + PKCE, Client Credentials, neden Implicit oldu
- OpenID Connect (OIDC) ve sosyal login mantigi
- Sifre hashleme: bcrypt/argon2, neden asla plaintext/md5
- Yetkilendirme modelleri: RBAC, ABAC, scope/claim tabanli
- BOLA/IDOR onleme: her istekte sahiplik (ownership) kontrolu
- Broken Function Level Authorization (admin endpoint koruma)
- FastAPI'de OAuth2PasswordBearer, dependency ile current_user ve scope kontrolu
- API key, mTLS ve servisler-arasi kimlik (kavramsal)

### Web Guvenligi — OWASP, Saldirilar ve Savunma  `[advanced/browser]`
_Neden senior:_ Senior icin guvenlik bir 'ekstra' degil, her satirin arka planinda calisan bir dusunce bicimidir. OWASP Web Top 10 ve OWASP API Top 10'i bilmek, SQLi/XSS/CSRF/SSRF'i hem saldiran hem savunan gozuyle anlamak; bir hatanin sirket capinda veri ihlaline donusmesini engeller. Cogu kurs bunu yuzeysel gecer.
- OWASP Top 10 (Web) ve OWASP API Security Top 10 (2023) farki ve haritasi
- SQL Injection: nasil olusur, parametreli sorgu/ORM ile kesin cozum
- XSS (Stored/Reflected/DOM): output encoding, CSP header
- CSRF: token, SameSite cookie, neden API'lerde farkli
- SSRF (API7): kullanici URL'sini dogrulamadan fetch etme tehlikesi
- BOLA/BOPLA/BFLA (API1/API3/API5) yetkilendirme acik aileleri
- Unrestricted Resource Consumption (API4): payload/limit/timeout savunmasi
- Mass assignment, insecure deserialization (pickle tehlikesi)
- Security misconfiguration (API8): debug=True, acik CORS, default secret
- Secret yonetimi: env, vault, .env'i repoya koymamak, key rotation
- Guvenli header'lar: HSTS, X-Content-Type-Options, CSP, X-Frame-Options
- Input validation vs output encoding ayrimi (her sey Pydantic degil)
- Dependency/supply-chain guvenligi: pip-audit, SCA, lockfile
- Loglama'da PII/sir sizdirmamak, hata mesajinda ic detay vermemek

### Veri Katmani — ORM, SQLAlchemy ve Veritabani Bilinci  `[advanced/promod]`
_Neden senior:_ Performans problemlerinin buyuk cogunlugu DB katmanindadir (N+1 sorgu, indekssiz tablo, yanlis transaction). Senior; ORM'in urettigi SQL'i okur, indeks tasarlar, transaction izolasyon seviyelerini bilir ve migration'i guvenli yapar. Kalici DB ve baglanti havuzu canli sunucu gerektirdiginden bu PRO MOD'dur.
- ORM nedir, avantaj/dezavantaj, ne zaman ham SQL
- SQLAlchemy 2.0 Core vs ORM, Session ve Engine, connection pool
- Modeller, iliskiler (one-to-many, many-to-many), lazy vs eager loading
- N+1 sorgu problemi: tespit ve cozum (joinedload/selectinload; Django'da select_related/prefetch_related)
- Indeksler: B-tree, composite, kismi indeks; EXPLAIN/EXPLAIN ANALYZE okuma
- Transaction, ACID, izolasyon seviyeleri, deadlock ve race condition
- Optimistic vs pessimistic locking
- Migration yonetimi: Alembic (FastAPI) / Django migrations; geri donulebilir migration
- Async SQLAlchemy ve async DB driver'lari
- Repository / Unit of Work pattern ile veri erisimini soyutlama (Cosmic Python)
- Connection pool ayarlari ve sunucu worker sayisi ile iliskisi
- Read replica, sharding ve denormalizasyon (kavramsal)

### Flask ve Mikro-Framework Felsefesi  `[intermediate/mixed]`
_Neden senior:_ Flask hala devasa bir legacy ve mikroservis tabaninda; senior, 'magic yok' bir framework'te WSGI, blueprint, app context ve uzanti ekosistemini bilerek FastAPI/Django ile dogru karsilastirma yapabilir. Framework secimini gerekce ile savunmak senior yetkinligidir.
- WSGI nedir (Flask) vs ASGI (FastAPI) — senkron vs asenkron sunucu modeli
- Routing, view fonksiyonlari, request/response nesneleri
- Blueprint ile modul yapisi, application factory pattern
- App context ve request context (g, current_app), thread-local tuzaklari
- Jinja2 templating ve auto-escaping (XSS savunmasi)
- Flask uzantilari: SQLAlchemy, Migrate, Marshmallow, JWT-Extended
- Flask ile REST API ve hata yonetimi
- Flask vs FastAPI vs Django: ne zaman hangisi (karar matrisi)

### Django ve Django REST Framework (DRF) — Batarya Dahil  `[advanced/promod]`
_Neden senior:_ Django, buyuk urunlerin ve admin-agirlikli sistemlerin omurgasi. Senior; MVT'yi, ORM'i, signal/middleware yasam dongusunu ve DRF'in serializer/viewset/permission katmanlarini bilir, ayrica Django'nun guvenlik defaultlarini (CSRF, ORM ile SQLi korumasi) anlar. Canli sunucu + kalici DB gerektigi icin PRO MOD.
- Django mimarisi: MVT (Model-View-Template), proje vs app
- Django ORM derin: QuerySet lazy evaluation, annotate/aggregate, F/Q nesneleri
- select_related / prefetch_related ile N+1 cozumu
- Migration sistemi, data migration, fake migration
- Django admin'i ozellestirme (gercek operasyonel deger)
- Middleware yasam dongusu ve custom middleware
- Signals: ne zaman faydali, ne zaman antipattern
- Form ve validation, Django'nun yerlesik guvenligi (CSRF, XSS, SQLi korumasi)
- DRF: Serializer vs ModelSerializer, validation
- DRF: APIView vs ViewSet vs GenericView, router
- DRF: Authentication ve Permission siniflari, throttling
- DRF: pagination, filtering, versioning
- Django settings yonetimi (ortam bazli), ASGI ile async Django
- Django mi FastAPI mi: karar gerekceleri

### GraphQL ve WebSocket — REST'in Otesinde Iletisim  `[advanced/mixed]`
_Neden senior:_ Senior, her problemi REST cekicine vurmaz; over/under-fetching cozumu icin GraphQL'i, gercek-zamanli (chat, notification, canli pano) ihtiyac icin WebSocket'i degerlendirir. Ayrica GraphQL'in kendine ozgu guvenlik (query depth/complexity) ve N+1 (DataLoader) sorunlarini bilir.
- GraphQL nedir: schema, query, mutation, subscription
- GraphQL vs REST: over/under-fetching, tek endpoint trade-off'u
- Strawberry / Ariadne ile Python GraphQL (kavramsal + ornek)
- GraphQL N+1 ve DataLoader ile batching
- GraphQL guvenligi: query depth/complexity limiti, introspection riski
- WebSocket protokolu: handshake, full-duplex, frame mantigi
- FastAPI ile WebSocket endpoint, connection manager, broadcast
- Server-Sent Events (SSE) vs WebSocket vs polling (dogru secim)
- Olcekte WebSocket: sticky session, pub/sub (Redis) ile coklu worker
- Gercek-zamanli uygulama tasarimi (chat/bildirim ornegi)

### Caching, Rate Limiting ve Redis ile Olceklenebilirlik  `[advanced/promod]`
_Neden senior:_ Olcek geldiginde fark senior'da aciga cikar: neyi, nerede (client/CDN/app/DB), ne kadar sure cache'leyecegini ve invalidation'i (en zor problem) cozer. Rate limiting'i hem maliyet hem guvenlik (API4, brute-force) icin tasarlar. Redis canli servis gerektirdiginden PRO MOD.
- Caching katmanlari: browser, CDN, reverse proxy, application, DB query cache
- Cache stratejileri: cache-aside, read-through, write-through, write-behind
- Cache invalidation, TTL, stale-while-revalidate, cache stampede onleme
- Redis veri yapilari: string, hash, list, set, sorted set, ne icin
- Redis ile session store ve dagitik cache
- Idempotency key ve dedup icin Redis
- Rate limiting algoritmalari: token bucket, sliding window, fixed window
- Rate limit'i auth/brute-force ve maliyet (API4) icin kullanma
- Distributed lock (Redlock kavrami) ve tuzaklari
- Cache key tasarimi ve cardinality, memory limiti, eviction policy
- Onbellek tutarliligi ve eventual consistency

### Arka Plan Gorevleri ve Celery ile Asenkron Is Akislari  `[advanced/promod]`
_Neden senior:_ Senior, yavas isi (e-posta, rapor, ML cikarimi, dis API) request-response dongusunden cikarir; yoksa sistem timeout ve cokme yasar. Celery'nin broker/worker/result modelini, retry/idempotency'yi ve 'at-least-once' teslimatin getirdigi sorunlari bilmek production-ready olmanin sartidir. Worker'lar PRO MOD gerektirir.
- Neden background job: uzun isi request'ten ayirmak
- Mesaj kuyrugu mantigi: broker (Redis/RabbitMQ), worker, result backend
- Celery task tanimlama, apply_async, ETA/countdown, routing
- Retry, exponential backoff, max_retries ve idempotent task tasarimi
- At-least-once teslimat ve duplicate isleme sorunu (idempotency)
- Zamanlanmis gorevler: Celery Beat, cron benzeri isler
- Task chaining, group, chord (is akisi orkestrasyon)
- Dead letter queue, hata izolasyonu, monitoring (Flower)
- FastAPI BackgroundTasks vs Celery: ne zaman hangisi
- Uzun gorevde ilerleme bildirimi (WebSocket/poll), sonuc saklama
- Alternatifler: RQ, Dramatiq, arq (async), Taskiq — kisa karsilastirma

### Test Etme — pytest, API Testi ve Test Stratejisi  `[advanced/mixed]`
_Neden senior:_ Senior'in kodu test edilebilir mimariden cikar; dependency override, fixture ve test piramidi olmadan production'a guvenle deploy edilemez. Cogu junior 'elle denedim' der; senior, regresyon korkusu olmadan refactor edebilmek icin testi tasarima gomerek yazar.
- Test piramidi: unit / integration / e2e dengesi
- pytest temelleri: fixture, parametrize, marker, conftest
- FastAPI TestClient ve httpx.AsyncClient ile endpoint testi
- Dependency override ile DB/auth/dis servisi izole etme
- Test veritabani: transaction rollback, factory_boy, faker
- Mocking vs faking vs stubbing; unittest.mock, monkeypatch
- Dis servis testi: responses/respx ile HTTP mock, VCR pattern
- Coverage olcumu ve anlamli kapsam (yuzde tuzagi)
- TDD dongusu (red-green-refactor) ve test-first auth/endpoint
- Property-based testing (Hypothesis) tanitimi
- Guvenlik/regresyon testi: yetki bypass, rate limit testi
- CI'da test calistirma, hizli test izolasyonu

### Mimari Desenler ve Temiz Backend Tasarimi  `[expert/browser]`
_Neden senior:_ Bir senior'i staff'a tasiyan sey, framework degil mimaridir: katmanlama, bagimlilik tersine cevirme (DIP), domain modelleme. Bu desenler kodu framework'ten bagimsiz, test edilebilir ve degisime dayanikli kilar. Saf tasarim/mantik oldugundan browser'da ogretilebilir.
- Katmanli mimari: presentation / service / repository / domain
- Bagimlilik tersine cevirme (DIP): domain altyapiya bagli olmamali
- Repository pattern: veri erisimini soyutlama (port/adapter)
- Unit of Work: atomik islem sinirini modelleme
- Service layer / use-case ve ince controller
- Domain model ve hafif Domain-Driven Design (entity, value object, aggregate)
- DTO vs domain model vs ORM model ayrimi
- Hexagonal / ports-and-adapters mimari (Cosmic Python)
- Olaya dayali mimari (event-driven) ve domain event'leri (kavramsal)
- Mikroservis vs monolit: modular monolith ve sinir cizme
- 12-Factor App ilkeleri ve config/secret ayrimi
- Kod kokusu/antipattern: anemic model, god object, fat controller

### Deployment, Containerization ve Gozlemlenebilirlik  `[expert/promod]`
_Neden senior:_ Senior, 'localde calisiyor' demez; uygulamayi guvenli, gozlemlenebilir ve tekrar uretilebilir sekilde production'a tasir. Worker sayisi, graceful shutdown, health check, structured log ve metric olmadan bir servis production-ready degildir. Bu tamamen canli ortam oldugundan PRO MOD.
- ASGI/WSGI sunucu: uvicorn (async), gunicorn process manager, worker sayisi formulu
- Worker tipi secimi (uvicorn worker) ve CPU/IO'ya gore tuning
- Reverse proxy (nginx/traefik): TLS sonlandirma, gzip, static, WebSocket proxy
- Docker: imaj yazma, multi-stage build, kucuk/guvenli imaj, .dockerignore
- Docker Compose ile app+db+redis+worker yerel ortam
- Ortam degiskeni / secret yonetimi, 12-factor config
- Graceful shutdown, health check (liveness/readiness), zero-downtime deploy
- Structured logging (JSON), correlation/request ID, log seviyeleri
- Metrics (Prometheus) ve dashboard (Grafana): latency, error rate, saturation
- Distributed tracing (OpenTelemetry) tanitimi
- Error tracking (Sentry) ve alerting
- Kubernetes'e genel bakis: pod replica, neden tek uvicorn process per pod
- CI/CD hatti: lint -> test -> build -> deploy, rollback stratejisi

### Capstone — Production-Grade Backend Projesi  `[expert/promod]`
_Neden senior:_ Tum parcalari birlestiren bitirme projesi senior yetkinligini kanitlar: tasarim karari, guvenlik, test, gozlemlenebilirlik ve deploy bir arada. Tek bir endpoint degil, uctan uca bir sistem kurmak juniordan ayiran somut ciktidir.
- Gercekci bir domain secimi (or. coklu kullanicili gorev/siparis sistemi)
- OpenAPI-first sozlesme ve modul-bazli FastAPI yapisi
- JWT + refresh + RBAC ile tam auth, BOLA korumali endpoint'ler
- SQLAlchemy + Alembic ile veri katmani, N+1 olcum ve optimizasyon
- Redis ile cache + rate limiting, Celery ile background job
- WebSocket ile gercek-zamanli bildirim
- Kapsamli test (unit+integration), %anlamli coverage, CI
- Dockerize + docker-compose + nginx + gunicorn/uvicorn
- Structured logging + Prometheus metrics + Sentry
- Guvenlik gozden gecirme: OWASP API Top 10 checklist
- Yuk testi (locust/k6) ve darbogaz analizi
- README + mimari karar kayitlari (ADR)

**Senior must-know:** Async event loop modeli ve 'async endpoint icinde blocking cagri yapma' kuralinin nedeni (production cokme #1 sebebi); OWASP API Security Top 10 (2023) — ozellikle BOLA (API1), Broken Authentication (API2), BOPLA (API3), BFLA (API5), SSRF (API7); JWT yasam dongusu: imza dogrulama, exp/iat kontrolu, alg:none tuzagi, refresh token rotation ve revocation problemi; OAuth2 Authorization Code + PKCE akisini ve neden Implicit flow'un terk edildigini bilmek; N+1 sorgu problemini tespit ve cozum (joinedload/selectinload, select_related/prefetch_related) ve EXPLAIN okuma; Transaction izolasyon seviyeleri, race condition, optimistic/pessimistic locking; Pydantic ile request/response semasini ayirmak ve mass-assignment'i (over-posting) onlemek; Idempotency: idempotent metodlar ve idempotency-key ile guvenli POST tekrari (odeme senaryosu); Cache invalidation stratejileri ve cache stampede/thundering herd onleme; Rate limiting'i hem maliyet (API4) hem guvenlik (brute-force) icin algoritma seviyesinde tasarlamak; Background job'da at-least-once teslimat ve idempotent task tasarimi (duplicate isleme); Dependency injection ile katmanli mimari + test icin dependency override; Repository / Unit of Work / service layer ile framework'ten bagimsiz, test edilebilir tasarim; gunicorn+uvicorn worker tuning, graceful shutdown, liveness/readiness health check; Structured logging + request ID + metrics (Prometheus) — gozlemlenebilirlik olmadan production yok; Secret yonetimi: .env'i repoya koymamak, key rotation, debug=True ile production'a cikmamak (API8); API versiyonlama ve geriye uyumluluk/deprecation politikasi

**Çoğu kursun atladığı:** Cogu kurs 'async def' yazmayi ogretir ama event loop'u, GIL'i ve blocking cagrinin event loop'u nasil kilitledigini hic anlatmaz — ogrenci async kodu yanlis yazar; HTTP'yi 'GET/POST' duzeyinde gecip idempotency, status kodu semantigi, ETag/cache header ve CORS preflight'i atlarlar; Auth genelde 'JWT uret-dogrula' ile biter; refresh token rotation, revocation, alg:none tuzagi, OAuth2 flow secimi ve PKCE atlanir; BOLA/IDOR (sahiplik kontrolu) neredeyse hicbir baslangic kursunda yok — en sik gercek dunya acigi budur; Pydantic 'validasyon' olarak ogretilir ama request/response semasi ayrimi ve mass-assignment savunmasi atlanir; ORM ogretilir ama N+1 problemi, uretilen SQL'i okuma, indeks ve transaction izolasyonu cogu zaman hic gecilmez; Caching anlatilir ama en zor kisim olan cache invalidation ve cache stampede hicbir yerde yok; Background job 'Celery task yaz' ile biter; at-least-once teslimat, idempotency ve retry/backoff tasarimi atlanir; Test cogu kursta ya hic yok ya da yuzeysel; dependency override, test DB izolasyonu, dis servis mock'lama ve guvenlik/regresyon testi eksik; Mimari (repository, unit of work, service layer, DIP) neredeyse hic ogretilmez — ogrenci her seyi tek view/router'a yazar; Deployment 'flask run' duzeyinde kalir; gunicorn worker tuning, graceful shutdown, health check, reverse proxy ve structured logging atlanir; Gozlemlenebilirlik (metrics, tracing, correlation ID, alerting) hemen hemen hicbir mufredatta yok; Rate limiting ve resource consumption (DoS/maliyet) savunmasi tasarima dahil edilmez; Secret/config yonetimi ve 12-factor disiplini atlanir; ogrenci secret'i koda gomer; WebSocket coklu worker'da pub/sub (Redis) ile olceklenmesi ve sticky session konusu atlanir; Framework karsilastirmasi (Flask vs FastAPI vs Django) gerekceyle yapilmaz; ogrenci ne zaman hangisini secemeyi ogrenmez

---
## Veri Bilimi + İstatistik (NumPy, pandas, polars, görselleştirme, istatistik, olasılık, hipotez testleri, EDA)

**Özet:** Bir senior veri bilimci/analist için bu domain "kütüphane sözdizimi bilmek" değildir; veriyi doğru temsil etmek, doğru istatistiksel soruyu sormak ve sonucu güvenle yorumlamaktır. Senior beklentisi: (1) NumPy'ı bellek seviyesinde anlamak — broadcasting, strides, view/copy ayrımı, vectorization'ın NEDEN hızlı olduğu (C/SIMD), nereye kadar ölçeklendiği; (2) pandas'ı performans ve doğruluk açısından ustaca kullanmak — groupby-apply-transform farkı, merge semantiği (1:1/1:m/m:m, indicator), MultiIndex, zaman serisi (resample, rolling, timezone), dtype/kategorik ile bellek yönetimi, SettingWithCopy tuzağı, method chaining; (3) istatistiği "formül ezberi" değil çıkarım aracı olarak kullanmak — p-değerinin GERÇEK anlamı, etki büyüklüğü (effect size), güç (power), çoklu karşılaştırma düzeltmesi, hangi testin hangi varsayımla seçileceği, güven aralığının yorumu; (4) EDA'yı metodoloji olarak yürütmek — missingness mekanizması (MCAR/MAR/MNAR), aykırı değer, veri sızıntısı (leakage), Simpson paradoksu, dağılım/ölçek doğrulaması; (5) örnekleme ve önyargı (bias) farkındalığı; (6) görselleştirmeyi yanıltmadan, doğru grafik tipiyle hikâye anlatma. Senior olmayan biri "kod çalıştı" der; senior "bu sonuç istatistiksel olarak doğru mu, pratik olarak anlamlı mı, veri bunu desteklemekte mi?" diye sorar. Çoğu kurs kütüphane API'sini öğretir ama bu "neden/ne zaman/güvenilir mi" katmanını atlar — burada o katman özellikle kapsanır.

### NumPy Çekirdeği: ndarray, dtype ve Bellek Modeli  `[intermediate/browser]`
_Neden senior:_ Bir senior pandas/sklearn dahil tüm sayısal yığının NumPy ndarray üzerinde durduğunu bilir. dtype seçiminin bellek ve taşma (overflow) etkisini, ndarray'in 'düz bir bellek bloğu + şekil/strides metadatası' olduğunu anlamadan ne performansı ne de tuhaf hataları (int8 taşması, NaN'ın float zorunluluğu) açıklayamaz.
- ndarray nedir: liste değil, tek tip + sabit boyut bitişik bellek bloğu
- dtype'lar: int8/16/32/64, float32/64, bool, complex; bellek/hassasiyet dengesi
- Tamsayı taşması (overflow) ve sessiz hatalar; NaN neden float gerektirir
- Array oluşturma: array, zeros, ones, full, arange, linspace, eye, random.Generator
- shape, ndim, size, itemsize, nbytes — bir array'in bellek ayak izini hesaplama
- C-order vs F-order (satır/sütun major) ve neden önemli
- astype ile tip dönüşümü, kopya maliyeti
- Mini proje: aynı veriyi farklı dtype'larla tutup bellek farkını ölçme

### NumPy İndeksleme, Dilimleme, View vs Copy  `[intermediate/browser]`
_Neden senior:_ View vs copy ayrımı NumPy'daki bir numara değil, en sık sessiz-bug kaynağıdır: bir senior temel dilimlemenin VIEW (aynı belleğe bakan pencere) döndürdüğünü, gelişmiş indekslemenin (boolean/fancy) COPY döndürdüğünü bilir; bunu bilmeden 'neden orijinal array değişti / neden değişmedi' sorusunu asla çözemez.
- Temel indeksleme ve dilimleme (basic slicing)
- View (görünüm) kavramı: dilim aynı belleğe bakar — birini değiştirmek diğerini değiştirir
- Boolean (maske) indeksleme — kopya döndürür
- Fancy (integer array) indeksleme — kopya döndürür
- np.may_share_memory / base ile view mı copy mi kontrolü
- Çok boyutlu indeksleme, ellipsis (...), newaxis ile eksen ekleme
- Koşullu seçim ve atama: a[a>0]=0, np.where
- Sık hata: zincirleme indeksleme ile beklenmeyen kopya
- Mini proje: bir görüntü matrisinde view ile bölge güncelleme vs copy ile bağımsız kopya

### Broadcasting ve Vectorization — NumPy'ın Kalbi  `[advanced/browser]`
_Neden senior:_ Vectorization (döngüsüz, dizi-düzeyi işlem) ve broadcasting (farklı şekilli dizileri kopyasız hizalama) bir senioru junior'dan ayıran çekirdek beceridir. Senior, Python döngüsünün neden 10-100x yavaş olduğunu (yorumlayıcı overhead), işlemin neden C/SIMD seviyesinde yapıldığını ve broadcasting kurallarını ezbersiz, mantığıyla uygular.
- Vectorization nedir: döngü yerine dizi-düzeyi işlem; neden hızlı (C döngüsü + SIMD)
- Python for döngüsü vs vektörel işlem — gerçek zamanlama karşılaştırması
- Broadcasting kuralları: şekil sağdan hizalanır, 1 olan eksen genişler
- Broadcasting'in kopyasız çalışması (sanal genişletme) — bellek avantajı
- Yaygın broadcasting hataları: shape mismatch, istemeden (n,) vs (n,1)
- reshape, ravel, flatten, transpose, swapaxes, expand_dims
- Eksen (axis) mantığı: axis=0 sütun yönü, axis=1 satır yönü — sezgi kurma
- Mesafe matrisi gibi broadcasting klasikleri
- Mini proje: iki nokta kümesi arasında öklid mesafe matrisini döngüsüz hesaplama

### ufuncs, Agregasyon, Eksen İndirgemeleri ve İleri NumPy  `[advanced/browser]`
_Neden senior:_ Senior ufunc'ların (universal function) eleman-bazlı C operatörleri olduğunu, out=/where= ile geçici dizi üretmeden çalışılabildiğini, reduce/accumulate ve einsum gibi araçların okunabilir+hızlı çözümler sağladığını bilir. Bu, büyük veride bellek patlamasını önler.
- ufunc nedir: eleman-bazlı C fonksiyonu (add, multiply, exp, log, sqrt...)
- Agregasyonlar: sum, mean, std, min/max, argmin/argmax, cumsum, prod
- axis parametresiyle indirgeme ve keepdims
- out= ve where= ile geçici dizi (temporary) üretmeden işlem
- NaN-güvenli fonksiyonlar: nanmean, nansum, nanstd
- np.where, np.select, np.clip, np.unique, np.bincount, np.digitize
- Sıralama: sort, argsort, partition; searchsorted
- einsum ile matris çarpımı/iz/dış çarpım — okunabilir tensör işlemleri (tanıtım)
- Lineer cebir temelleri: dot, matmul (@), inv, solve, eig (tanıtım)
- Mini proje: bir veri setinde z-skoru ve aykırı değer maskesini tamamen vektörel üretme

### Rastgelelik, Tohum (Seed) ve Tekrarlanabilirlik  `[intermediate/browser]`
_Neden senior:_ Senior, sonuçların tekrarlanabilir (reproducible) olması gerektiğini bilir ve eski global np.random yerine modern np.random.default_rng (Generator API) kullanır; tohumun (seed) ne işe yaradığını, neden raporlanması gerektiğini ve örnekleme/simülasyonda determinizmin önemini anlar.
- Sözde-rastgelelik (pseudo-random) nedir, tohum (seed) ne yapar
- Modern API: np.random.default_rng(seed) ve Generator
- Dağılımlardan örnekleme: normal, uniform, binomial, poisson, choice
- permutation, shuffle ve örnekleme; replace=True/False
- Neden eski RandomState yerine Generator (istatistiksel kalite)
- Tekrarlanabilirlik: aynı seed = aynı sonuç; raporlamada belirtme
- Monte Carlo sezgisi: simülasyonla olasılık tahmini
- Mini proje: pi sayısını Monte Carlo ile tahmin etme (tekrarlanabilir)

### pandas Temelleri: Series, DataFrame ve Veri Okuma  `[beginner/browser]`
_Neden senior:_ Series/DataFrame'in 'indeksli NumPy dizisi' olduğunu ve indeks'in (Index) pandas'ın ayırt edici gücü olduğunu kavramak temeldir. Senior, veri okurken dtype'ları kontrol eder, parse_dates kullanır ve 'her şey object oldu' tuzağına düşmez.
- Series: indeksli tek boyutlu dizi; DataFrame: sütunları Series olan tablo
- Index (etiket) kavramı — pandas'ı diziden ayıran şey
- Oluşturma: dict, liste, NumPy array'den; from_records
- read_csv derinlemesine: dtype, parse_dates, na_values, usecols, nrows, chunksize
- Excel/JSON/parquet okuma (tanıtım), parquet'in neden tercih edildiği
- info(), describe(), head/tail, shape, dtypes, memory_usage(deep=True)
- Sütun seçimi: [], .loc, .iloc farkı (etiket vs konum)
- Sık hata: object dtype patlaması, kötü tip çıkarımı
- Mini proje: gerçek bir CSV'yi doğru dtype'larla okuyup özetini çıkarma

### pandas İndeksleme, Seçim ve SettingWithCopy Tuzağı  `[intermediate/browser]`
_Neden senior:_ loc/iloc ayrımını ve SettingWithCopyWarning'in NEDENİNİ (view mı copy mı belirsizliği) anlamak senior göstergesidir. Çoğu junior bu uyarıyı görmezden gelir; senior zincirleme indekslemeyi terk edip tek .loc ataması yapar ve sessiz veri bozulmasını önler.
- .loc (etiket) vs .iloc (konum) — tam ayrım ve uçlar (loc kapsayıcı)
- Boolean maskeleme ve çoklu koşul (&, |, ~ ve parantez zorunluluğu)
- query() ile okunabilir filtreleme
- isin, between, where, mask
- SettingWithCopyWarning: nedeni view/copy belirsizliği — neden tehlikeli
- Zincirleme indekslemeden kaçınma: tek .loc ataması
- copy() ne zaman gerekli; Copy-on-Write (pandas 3.0 varsayılanı) ne değiştirir
- at/iat ile tek hücre hızlı erişim
- Mini proje: bir veri setini güvenli şekilde filtreleyip yeni sütun türetme

### Veri Temizleme: Eksik Değer, Tip Dönüşümü, Metin  `[intermediate/browser]`
_Neden senior:_ Senior eksik değeri körlemesine doldurmaz; önce mekanizmasını (MCAR/MAR/MNAR) sorgular ve doldurma kararının modeli nasıl etkilediğini bilir. NaN/NA/NaT ayrımını, nullable dtypes'ı ve metin temizliğinin (str accessor) vektörel yapıldığını bilir.
- Eksik veri türleri: NaN (float), None, NaT (zaman), pd.NA (nullable)
- isna/notna, eksik harita (missingness map) çıkarma
- dropna stratejileri (axis, how, thresh, subset)
- fillna: sabit, ileri/geri doldurma (ffill/bfill), grup-bazlı doldurma
- Doldurma kararının önyargı (bias) riski — körlemesine ortalama doldurmanın tehlikesi
- Tip dönüşümü: to_numeric, to_datetime, astype, convert_dtypes
- Nullable dtypes (Int64, boolean, string) ve pandas 3.0 PyArrow backend (tanıtım)
- Metin: .str accessor (lower, strip, replace, contains, extract, split)
- Yinelenenler: duplicated, drop_duplicates; map/replace ile değer eşleme
- Mini proje: kirli bir veri setini temizleyip analiz-hazır hale getirme

### GroupBy: Split-Apply-Combine, agg/transform/filter  `[advanced/browser]`
_Neden senior:_ GroupBy pandas'ın en güçlü ve en yanlış kullanılan aracıdır. Senior agg (indirgeme), transform (grup-bazlı yayma, aynı şekil) ve apply (genel ama yavaş) farkını bilir; apply'ı sadece yerleşik fonksiyon yetmeyince kullanır ve kategorik dtype ile groupby'ı hızlandırır.
- Split-apply-combine zihinsel modeli
- Tek/çok sütunla gruplama; gruplara erişim, ngroups, size, count
- agg: tek/çok fonksiyon, sütun-bazlı farklı agregasyon (named aggregation)
- transform: grup-bazlı yayma (aynı boyut) — grup ortalamasıyla normalize/doldurma
- filter: grup koşuluyla satır eleme
- apply: ne zaman gerekli, neden yavaş, nasıl kaçınılır
- Performans: kategorik dtype ile hızlandırma, observed=True
- Pencere içi sıralama: rank, cumsum, shift, diff grup içinde
- Yaygın tuzak: grup-bazlı doldurmada transform kullanımı
- Mini proje: satış verisinde müşteri-bazlı metrikler (RFM benzeri özet) üretme

### Birleştirme (merge/join/concat) ve İlişki Semantiği  `[advanced/browser]`
_Neden senior:_ Senior bir merge'den önce ilişki kardinalitesini (1:1, 1:çok, çok:çok) düşünür; validate= ile doğrular ve indicator= ile eşleşmeyenleri görür. Sessiz satır patlaması (çok:çok kazası) ve eşleşmeme kaynaklı NaN'ları önlemek senior refleksidir.
- merge türleri: inner, left, right, outer — Venn sezgisi
- Birleştirme anahtarı: on, left_on/right_on, indeks üzerinden join
- İlişki kardinalitesi: 1:1, 1:çok, çok:çok ve validate= ile doğrulama
- indicator=True ile eşleşme denetimi; eşleşmeyen satır teşhisi
- Çok:çok birleşmenin satır patlaması tehlikesi
- concat: dikey/yatay; eksen ve indeks hizalama
- Anti-join / yalnızca-sol kayıtları bulma deseni
- Performans: birleştirmeden önce filtreleme, anahtarı kategorik yapma
- Mini proje: 3 tabloyu (müşteri, sipariş, ürün) doğru kardinaliteyle birleştirip rapor

### Yeniden Şekillendirme: pivot, melt, stack, MultiIndex  `[advanced/browser]`
_Neden senior:_ Geniş (wide) ve uzun (long/tidy) format arasında akıcı dönüşüm senior becerisidir; analiz ve görselleştirme çoğu zaman 'tidy' veri ister. MultiIndex'i (hiyerarşik indeks) korkmadan kullanmak — xs, swaplevel, droplevel — karmaşık özetleri yönetir.
- Tidy data ilkesi: her değişken sütun, her gözlem satır
- melt (geniş→uzun) ve pivot/pivot_table (uzun→geniş)
- pivot_table: aggfunc, margins, fill_value, çoklu indeks/sütun
- stack/unstack ve MultiIndex'le ilişkisi
- MultiIndex: oluşturma, .loc ile seçim, xs, swaplevel, droplevel, sort_index
- crosstab ile çapraz tablo ve normalize
- get_dummies (one-hot) — geniş forma dönüş
- Yaygın tuzak: pivot ile pivot_table farkı (tekrar eden anahtar)
- Mini proje: anket verisini uzun↔geniş çevirip çapraz özet tablosu üretme

### Zaman Serisi: DatetimeIndex, resample, rolling, Timezone  `[advanced/browser]`
_Neden senior:_ Zaman serisi senior için ayrı bir disiplindir: resample (zaman-bazlı groupby) ile rolling (kayan pencere) farkını, timezone'un (tz_localize vs tz_convert) tuzaklarını, sızıntı yaratmadan (geleceği görmeden) özellik üretmeyi bilmek kritiktir. Yanlış pencere = veri sızıntısı = sahte model başarısı.
- datetime, Timestamp, Timedelta, Period; to_datetime ve format
- DatetimeIndex oluşturma, date_range, frequency/offset aliases (D, W, ME, QE, h, min)
- Zaman-bazlı dilimleme ve indeksleme
- resample: yukarı/aşağı örnekleme (upsample/downsample), kapanış (closed/label) tuzakları
- rolling (sabit/zaman-tabanlı pencere), expanding, ewm (üstel ağırlıklı)
- shift/diff/pct_change ile gecikme (lag) ve değişim
- Timezone: tz_localize vs tz_convert, naive vs aware
- Sızıntı önleme: kayan pencere ile geleceği görmeden özellik üretme
- Eksik tarih/aralık doldurma, asfreq, reindex
- Mini proje: günlük veride 7-günlük hareketli ortalama + aylık resample raporu

### pandas Performans ve Bellek Optimizasyonu  `[expert/browser]`
_Neden senior:_ Senior 'çalışıyor' ile 'ölçeklenir' arasındaki farkı bilir: iterrows/apply yerine vektörleştirir, kategorik dtype ve downcast ile belleği yarıya indirir, chunksize ile büyük dosyaları akışla işler, eval/query ile bellek-verimli ifadeler kurar. Pyodide'in ~2GB tavanı bunu daha da kritik kılar.
- Neden iterrows/itertuples/apply yavaş — vektörleştirmeye geçiş
- Bellek profili: memory_usage(deep=True), dtype downcast (int64→int32, float64→float32)
- Kategorik (category) dtype: ne zaman bellek+hız kazandırır (düşük kardinalite)
- PyArrow backend ve string[pyarrow] (pandas 3.0) — bellek avantajı
- chunksize ile akışlı (streaming) okuma; parça parça agregasyon
- eval/query ile geçici dizi azaltma
- Method chaining + pipe ile okunur, ara-değişkensiz akış
- Profilleme: %timeit ile darboğaz bulma
- Tarayıcı (Pyodide) bellek sınırı ve küçük-veri stratejileri
- Mini proje: bir veri setinin bellek ayak izini optimize edip işlemleri hızlandırma

### Polars Tanıtımı: Lazy, Expression API ve Pandas Karşılaştırması  `[intermediate/mixed]`
_Neden senior:_ 2026'da senior, pandas tek seçenek değil; Polars'ın lazy evaluation (gecikmeli değerlendirme) ve sorgu optimizasyonuyla büyük veride ne zaman üstün olduğunu bilmeli. Expression API'nin neden daha öngörülebilir ve paralelleştirilebilir olduğunu kavramak modern bir yetkinliktir.
- Polars neden hızlı: Rust, Arrow bellek, çok çekirdek, lazy optimizasyon
- Eager vs Lazy API: scan_csv + collect, sorgu planı
- Expression (ifade) API: select, with_columns, filter, group_by, agg
- pandas ile zihinsel eşleme: aynı işlem iki kütüphanede
- Ne zaman Polars ne zaman pandas: ekosistem, veri boyutu, ekip
- Arrow ile sıfır-kopya pandas↔Polars köprüsü
- Pyodide notu: Polars tarayıcıda ön-derli değil → kavram tarayıcıda, çalıştırma Pro Mod
- Mini proje (Pro Mod): aynı analizi pandas ve Polars lazy ile yazıp süre karşılaştırma

### Veri Okuryazarlığı: Değişken, Ölçek Türleri ve Örnekleme  `[beginner/browser]`
_Neden senior:_ Her analizin temeli: bir değişkenin ölçek türü (nominal/ordinal/aralık/oran) hangi istatistik ve grafiğin geçerli olduğunu belirler; ortalamayı sıralı (ordinal) veriye uygulamak hatadır. Senior popülasyon/örneklem ve örnekleme önyargısını (sampling bias) baştan düşünür — yanlış örnek = yanlış sonuç.
- Veri okuryazarlığı nedir; gözlem birimi, değişken kavramı
- Değişken türleri: kategorik (nominal, ordinal) vs sayısal (kesikli, sürekli)
- Ölçek türleri: nominal/ordinal/aralık(interval)/oran(ratio) ve neyin geçerli olduğu
- Popülasyon vs örneklem (sample); parametre vs istatistik
- Örnekleme yöntemleri: basit rastgele, tabakalı (stratified), küme, sistematik
- Örnekleme önyargısı (sampling bias), seçim yanlılığı, hayatta kalan yanlılığı (survivorship)
- Örneklem büyüklüğü ve temsil gücü sezgisi
- Mini proje: bir veri setindeki her sütunun ölçek türünü etiketleme ve uygun özet seçme

### Betimleyici İstatistik: Merkezi Eğilim ve Dağılım Ölçüleri  `[intermediate/browser]`
_Neden senior:_ Senior ortalamanın aykırı değere duyarlı, medyanın dayanıklı (robust) olduğunu bilir ve çarpık dağılımda hangisini raporlayacağına bilinçli karar verir. Std/varyans/çeyrekler arası açıklık (IQR), çarpıklık (skew) ve basıklık (kurtosis) ile bir dağılımın 'şeklini' okumak temel senior becerisidir.
- Merkezi eğilim: aritmetik ortalama, medyan, mod — ne zaman hangisi
- Ortalama vs medyan: aykırı değere duyarlılık, çarpık dağılımda seçim
- Kartiller, yüzdelikler (percentile), çeyrekler arası açıklık (IQR)
- Yayılım: değişim aralığı (range), varyans, standart sapma
- Örneklem vs popülasyon varyansı (n vs n-1, ddof) — neden Bessel düzeltmesi
- Çarpıklık (skewness): sağa/sola çarpık dağılımı okuma
- Basıklık (kurtosis): kuyruk kalınlığı ve aykırı değer riski
- Değişim katsayısı (CV), standartlaştırma (z-skor)
- describe() çıktısını eleştirel okuma; merkezi eğilimin sınırları
- Mini proje: bir gelir dağılımını betimleyip 'neden medyan?' kararını gerekçelendirme

### Olasılık ve Dağılım Fonksiyonları  `[intermediate/browser]`
_Neden senior:_ İstatistiksel çıkarımın temeli olasılıktır. Senior PMF/PDF/CDF ayrımını, normal/binom/poisson dağılımlarının hangi gerçek olguyu modellediğini ve Merkezi Limit Teoremi'nin (CLT) neden t-test gibi testleri mümkün kıldığını bilir — bu olmadan p-değeri bir kara kutudur.
- Olasılık temelleri: olay, koşullu olasılık, bağımsızlık, Bayes sezgisi
- Rastgele değişken; kesikli vs sürekli dağılım
- PMF, PDF, CDF, PPF (quantile) — ne anlama gelirler
- Önemli dağılımlar: normal (Gauss), binom, poisson, üstel, uniform
- Hangi dağılım hangi olguyu modeller (sayım→poisson, başarı/başarısızlık→binom)
- scipy.stats kullanımı: pdf, cdf, ppf, rvs
- Merkezi Limit Teoremi (CLT): örneklem ortalamasının dağılımı neden normalleşir
- Standart normal, z-skor ve olasılık hesabı
- Mini proje: CLT'yi simülasyonla gösterme (herhangi dağılımdan ortalamalar → normal)

### Çıkarımsal İstatistik: Güven Aralığı, Standart Hata, Bootstrap  `[advanced/browser]`
_Neden senior:_ Senior bir noktasal tahminin (point estimate) belirsizliğini güven aralığıyla (confidence interval) ifade eder ve '%95 güven aralığı' ifadesinin GERÇEK anlamını (yanlış yorum tuzaklarıyla) bilir. Bootstrap ile dağılım varsayımı olmadan belirsizlik tahmini yapmak modern, güçlü bir senior aracıdır.
- Noktasal tahmin (point estimate) vs aralık tahmini
- Standart hata (standard error) vs standart sapma — kritik fark
- Güven aralığı: oluşturma ve DOĞRU yorum (yaygın yanlış yorum tuzakları)
- Güven düzeyi, kritik değer, t-dağılımı ne zaman
- Bootstrap: yeniden örnekleme ile belirsizlik tahmini (dağılım varsayımsız)
- Permütasyon testi sezgisi
- Tahmin edicinin yanlılığı (bias) ve varyansı
- Örneklem büyüklüğünün aralık genişliğine etkisi
- Mini proje: bir ortalamanın güven aralığını hem formülle hem bootstrap ile hesaplama

### Hipotez Testleri: t-test, ANOVA, Ki-kare ve p-değeri  `[advanced/browser]`
_Neden senior:_ Hipotez testi senior için en çok kötüye kullanılan araçtır. Senior p-değerinin 'H0 doğruyken bu kadar uç veriyi görme olasılığı' olduğunu bilir (hipotezin doğruluk olasılığı DEĞİL), testin varsayımlarını kontrol eder, doğru testi seçer ve istatistiksel anlamlılığı pratik anlamlılıkla karıştırmaz.
- H0/H1, tek/çift kuyruk, Tip I (alfa) ve Tip II (beta) hatası
- p-değerinin GERÇEK tanımı ve en yaygın 5 yanlış yorum
- Test seçim haritası: veri türü + grup sayısı + varsayım → hangi test
- Tek/iki örneklem t-testi, eşleştirilmiş (paired) t-test ve varsayımları
- Varsayım kontrolü: normallik (Shapiro), varyans homojenliği (Levene)
- Parametrik olmayan alternatifler: Mann-Whitney U, Wilcoxon, Kruskal-Wallis
- ANOVA: çoklu grup karşılaştırması ve post-hoc (Tukey)
- Ki-kare: bağımsızlık ve uyum iyiliği testi (kategorik)
- Etki büyüklüğü (effect size: Cohen's d), istatistiksel güç (power), örneklem planlama
- İstatistiksel vs pratik anlamlılık; büyük örneklemde 'her şey anlamlı' tuzağı
- Mini proje: bir A/B test verisinde doğru testi seçip etki büyüklüğüyle raporlama

### Çoklu Karşılaştırma, Korelasyon ve Kovaryans  `[advanced/browser]`
_Neden senior:_ Senior çok sayıda test yapınca yanlış-pozitif (false positive) oranının patladığını bilir ve Bonferroni/FDR düzeltmesi uygular — 'p-hacking' farkındalığı senior etiğidir. Korelasyonun nedensellik olmadığını, Pearson'ın doğrusal+aykırı-duyarlı, Spearman'ın dayanıklı olduğunu ayırt eder.
- Çoklu karşılaştırma problemi: çok test = şişen yanlış-pozitif oranı
- Aile-bazlı hata oranı (FWER) vs yanlış keşif oranı (FDR)
- Bonferroni ve Benjamini-Hochberg düzeltmeleri
- p-hacking ve çoklu deneme yanlılığı — etik ve pratik
- Kovaryans vs korelasyon: ölçek bağımlılığı
- Pearson (doğrusal), Spearman (sıralı/monoton), Kendall — ne zaman hangisi
- Korelasyon ≠ nedensellik; gizli değişken (confounder) ve sahte korelasyon
- Anscombe dörtlüsü: aynı korelasyon, farklı veri — neden görselleştir
- Mini proje: çok değişkenli veride korelasyon matrisi + çoklu test düzeltmesi

### Matplotlib: Mimari, Eksen Kontrolü ve Ustalaşma  `[intermediate/browser]`
_Neden senior:_ Senior matplotlib'in iki katmanlı (pyplot vs object-oriented Figure/Axes) yapısını bilir ve karmaşık, çok-panelli, yayın-kalitesinde grafikler için OO API kullanır — pyplot'un 'sihirli durum' (stateful) tuzağına düşmez. Grafiğin her bileşenini kontrol etmek senior göstergesidir.
- Figure / Axes / Artist hiyerarşisi; pyplot vs OO API farkı
- subplots, GridSpec ile çok panelli düzen
- Temel grafikler: line, scatter, bar, hist, boxplot
- Eksen kontrolü: limit, ticks, scale (log), ikincil eksen (twinx)
- Etiketleme: başlık, eksen adı, legend, annotate, metin
- Renk, colormap, stil (style sheets), rcParams
- Pyodide notu: yalnızca statik PNG (Agg backend) — etkileşimli backend yok
- Kaydetme: savefig, dpi, format; yayın kalitesi
- Sık hata: çok grafiği üst üste çizme, eksenleri karıştırma
- Mini proje: bir veri setinden 4 panelli özet figürü (OO API) üretme

### Seaborn ve İstatistiksel Görselleştirme  `[intermediate/browser]`
_Neden senior:_ Seaborn istatistiksel grafikleri tek satırda üretir ve tidy veriyle çalışır; senior figure-level (FacetGrid) vs axes-level fonksiyon farkını bilir, doğru grafik tipini (dağılım, ilişki, kategorik) veri sorusuna göre seçer ve grafiklerin yanıltmamasını sağlar.
- Seaborn felsefesi: tidy veri + istatistiksel grafik; matplotlib üstüne
- Figure-level (relplot/displot/catplot) vs axes-level (scatterplot/histplot) ayrımı
- Dağılım: histplot, kdeplot (yoğunluk), ecdfplot, rugplot
- İlişki: scatterplot, lineplot, regplot/lmplot (güven bandıyla)
- Kategorik: boxplot, violinplot, boxenplot, stripplot, barplot (ve hata çubukları)
- Çok değişkenli: pairplot (scatter matris), heatmap (korelasyon), jointplot
- hue/size/style ve FacetGrid ile çaprazlama (kırılım)
- Grafiğin yanıltmaması: eksen sıfırı, renk seçimi, fazla bilgi
- Mini proje: bir veri setinin tam görsel EDA panelini (dağılım+ilişki+kategorik) üretme

### Plotly Tanıtımı ve Etkileşimli Görselleştirme  `[beginner/mixed]`
_Neden senior:_ Senior, statik ve etkileşimli (interactive) görselleştirme arasındaki kullanım farkını bilir: keşif ve sunumda hover/zoom/filtre değer katar. Plotly Express ile hızlı, plotly.graph_objects ile tam kontrol farkını kavramak modern bir beceridir.
- Etkileşimli grafik ne zaman gerekli: keşif, dashboard, sunum
- Plotly Express (yüksek seviye) vs graph_objects (tam kontrol)
- Temel etkileşimli grafikler: scatter, line, bar, histogram, box
- Hover, zoom, legend filtreleme, animasyon (tanıtım)
- HTML'e dışa aktarma; rapor/dashboard'a gömme
- Pyodide notu: HTML çıktı tarayıcıda gösterilebilir; tam etkileşim Pro Mod'da daha akıcı
- Statik (matplotlib/seaborn) vs etkileşimli (plotly) seçim kriteri
- Mini proje: bir zaman serisini etkileşimli (zoom'lanabilir) grafikle sunma

### EDA Metodolojisi: Sistematik Keşifçi Veri Analizi  `[expert/browser]`
_Neden senior:_ EDA bir grafik koleksiyonu değil, disiplinli bir metodolojidir. Senior tekrarlanabilir bir sırayla ilerler: yapı→tek değişken→çift değişken→eksiklik mekanizması→aykırı değer→sızıntı taraması→Simpson paradoksu kontrolü. Bu metodoloji modelleme öncesi en kritik ve en çok atlanan aşamadır.
- EDA neden modellemeden önce gelir; 'veriyi tanı' disiplini
- Aşamalı çerçeve: yapı → tek değişken → iki değişken → çok değişken
- Veri setine ilk bakış: boyut, dtype, bellek, ilk/son satırlar, betimsel özet
- Eksik değer analizi: missingness haritası ve mekanizma (MCAR/MAR/MNAR) sezgisi
- Aykırı değer (outlier) tespiti: IQR çitleri, robust z-skor; aykırı ≠ silinecek
- Kategorik özet (frekans, kardinalite) vs sürekli özet (dağılım, çarpıklık)
- Çaprazlamalar: kategorik×sürekli, sürekli×sürekli, korelasyon matrisi
- Veri sızıntısı (leakage) taraması: hedeften sonra kaydedilen değişkenler
- Simpson paradoksu: gruplama değişince ilişkinin tersine dönmesi
- Veri seti hikâyesi: bulguları bir anlatıya dönüştürme
- Capstone EDA: ham bir veri setine uçtan uca metodolojik EDA + rapor

**Senior must-know:** p-değerinin GERÇEK tanımı: 'H0 doğruyken gözlenen kadar (veya daha) uç sonucu görme olasılığı' — H1'in doğru olma olasılığı DEĞİL; istatistiksel anlamlılık ≠ pratik anlamlılık; Etki büyüklüğü (effect size, Cohen's d) ve istatistiksel güç (power) — p-değeri tek başına yetmez; büyük örneklemde her fark 'anlamlı' çıkar; Çoklu karşılaştırma düzeltmesi (Bonferroni/FDR) ve p-hacking farkındalığı — çok test = şişen yanlış-pozitif; NumPy view vs copy ayrımı (basic slicing=view, boolean/fancy=copy) — sessiz bug'ların ana kaynağı; Broadcasting kurallarını ezbersiz uygulama ve vectorization'ın NEDEN hızlı olduğu (C döngüsü + SIMD, yorumlayıcı overhead'i atlama); pandas SettingWithCopy ve Copy-on-Write (pandas 3.0): zincirleme indekslemeden kaçınıp tek .loc ataması; GroupBy'da agg vs transform vs apply farkı ve apply'ın performans bedeli; merge kardinalitesi (1:1/1:çok/çok:çok), validate= ve indicator= ile satır patlamasını önleme; Zaman serisinde veri sızıntısı: kayan pencere/özelliklerin geleceği görmemesi; timezone tz_localize vs tz_convert; Eksik veri mekanizması (MCAR/MAR/MNAR) — körlemesine ortalama doldurmanın önyargı (bias) riski; Korelasyon ≠ nedensellik; Pearson vs Spearman seçimi; Anscombe dörtlüsü (önce görselleştir); Standart hata vs standart sapma farkı ve güven aralığının doğru yorumu; Merkezi Limit Teoremi'nin neden t-test/güven aralığını mümkün kıldığı; Ölçek türü (nominal/ordinal/aralık/oran) hangi istatistik ve grafiğin geçerli olduğunu belirler; ordinal'a ortalama uygulamak hata; Örnekleme önyargısı ve tekrarlanabilirlik (default_rng + seed raporlama); Matplotlib OO API (Figure/Axes) ile karmaşık grafik kontrolü; pyplot stateful tuzağı; Tidy (long) veri ilkesi ve geniş↔uzun dönüşüm akıcılığı (melt/pivot); Veri sızıntısı (leakage) taraması: hedeften sonra üretilen değişkenleri EDA'da yakalama; Simpson paradoksu: gruplama değiştiğinde ilişkinin tersine dönmesi

**Çoğu kursun atladığı:** p-değerinin gerçek tanımını öğretmeden t-test çağrısını gösterme — çoğu kurs scipy.stats.ttest_ind çağırır ama 'bu sonuç ne demek, varsayımları tutuyor mu' kısmını atlar; Etki büyüklüğü ve güç analizi hiç anlatılmaz; sadece 'p<0.05 ise anlamlı' ezberi verilir; Çoklu karşılaştırma / p-hacking konusu neredeyse her kursta yoktur; NumPy view vs copy ayrımı atlanır → öğrenci 'orijinal array neden değişti' diye saatlerce debug eder; Broadcasting kuralları ezberletilir ama NEDEN kopyasız ve neden hızlı olduğu (bellek+SIMD) açıklanmaz; GroupBy'da transform vs apply farkı; çoğu kurs sadece agg gösterir, grup-bazlı yayma/doldurmayı atlar; merge kardinalitesi ve çok:çok satır patlaması; validate=/indicator= hiç gösterilmez; SettingWithCopyWarning'in NEDENİ açıklanmaz; öğrenci uyarıyı görmezden gelmeyi öğrenir; Eksik veri körlemesine fillna(mean) ile doldurulur; MCAR/MAR/MNAR mekanizması ve önyargı riski anlatılmaz; Korelasyon ≠ nedensellik klişe olarak söylenir ama confounder/Simpson paradoksu örneklenmez; Standart hata vs standart sapma karıştırılır; güven aralığı yanlış yorumlanır (yaygın '%95 ihtimalle gerçek değer aralıkta' hatası); Zaman serisinde veri sızıntısı (geleceği gören özellik) ve timezone tuzakları atlanır; Bellek/dtype optimizasyonu (downcast, kategorik, chunksize) öğretilmez; öğrenci büyük veride çöker; Ölçek türlerinin hangi grafiğe/istatistiğe izin verdiği bağlantısı kurulmaz; Matplotlib hep pyplot ile öğretilir; OO API ve çok-panelli yayın grafikleri atlanır; Tekrarlanabilirlik (seed) ve modern default_rng yerine eski np.random.seed kullanılır; EDA bir metodoloji olarak değil, rastgele grafik üretme olarak öğretilir; sızıntı/Simpson kontrolü yoktur; Polars ve modern PyArrow backend gibi 2026 standartları hiç gündeme gelmez; Bessel düzeltmesi (ddof=1, n-1) ve örneklem vs popülasyon varyansı farkı açıklanmadan std kullanılır

---
## Veritabanları + Veri Mühendisliği (Databases + Data Engineering)

**Özet:** Bir senior'dan beklenen, "SQL yazabilmek"in çok ötesinde: SQL'i bir set-teorisi diliyle düşünmek (window functions, recursive CTE, doğru JOIN seçimi), sorgu planını okuyup index/istatistikle optimize etmek, ACID + izolasyon seviyeleri + MVCC + deadlock'u gerçekten kavramak ve transaction sınırlarını doğru çizmek, normalizasyon ile denormalizasyon (analitik) arasındaki tradeoff'u bilmek. ORM tarafında SQLAlchemy 2.0 (Core+ORM hibrit, Unit of Work, session lifecycle, eager/lazy loading, N+1) ve Django ORM tuzaklarını; migration disiplinini (Alembic/Django, zero-downtime) üretim seviyesinde uygulamak. Veri mühendisliği tarafında: dimensional modeling (star schema, SCD Type 2, surrogate key), idempotent/partition-overwrite ETL, Airflow orkestrasyonu, dbt ile transformasyon + data contracts/quality, ölçek kararı (pandas → DuckDB → Dask/PySpark), ve NoSQL'in (Redis cache patterns, MongoDB document modeling) nerede uygun olduğunu bilmek. Bu app tarayıcıda (Pyodide gömülü sqlite3, in-memory) SQL ve modelleme sezgisini canlı öğretir; kalıcı DB, PostgreSQL, Airflow, Spark gibi gerçek altyapı Pro Mod'a aittir — "tarayıcıda kavra, Pro Mod'da gerçeğini kur".

### Veritabanı Temelleri ve İlişkisel Model  `[beginner/browser]`
_Neden senior:_ Senior, ORM'in altında ne olduğunu bilmeli. İlişkisel modelin (tablo=ilişki, satır=tuple, sütun=attribute) ve key kavramlarının (PK/FK/aday anahtar) net oturmadığı yerde, sonradan yazılan tüm SQL ezbere kalır ve referential integrity hataları üretim ortamında patlar.
- Veritabanı nedir, neden dosya/JSON yetmez (eşzamanlılık, bütünlük, sorgu)
- İlişkisel model: tablo, satır (kayıt), sütun (alan), şema
- Primary key (birincil anahtar), foreign key (yabancı anahtar), aday/bileşik anahtar
- Referential integrity (referans bütünlüğü) ve constraint'ler (NOT NULL, UNIQUE, CHECK, DEFAULT)
- Veri tipleri: INTEGER/REAL/TEXT/BLOB (sqlite) vs gerçek tipler (sayısal, tarih, JSON)
- NULL'ın gerçek anlamı (üç değerli mantık: TRUE/FALSE/UNKNOWN) ve sık yapılan hatalar
- CREATE TABLE, ilişki kurma, ER (Entity-Relationship) diyagramı okuma

### SQL Sorgulama: SELECT'ten JOIN Ustalığına  `[intermediate/browser]`
_Neden senior:_ JOIN'i yanlış seçmek (INNER yerine LEFT, ya da fan-out yaratan çoklu join) sessizce yanlış sayı üretir — bu üretimde en pahalı bug türüdür. Senior, hangi join'in kaç satır döndüreceğini ve neden aggregate'lerin şiştiğini önceden görebilmeli.
- SELECT, WHERE, ORDER BY, LIMIT/OFFSET; DISTINCT'in maliyeti
- INNER / LEFT / RIGHT / FULL OUTER / CROSS JOIN: hangisi ne zaman, satır sayısı sezgisi
- Self join (kendiyle birleştirme) ve çoklu tablo join'leri
- JOIN fan-out tuzağı: aggregate'lerin neden şiştiği ve düzeltmesi
- GROUP BY, HAVING vs WHERE farkı, aggregate fonksiyonlar (COUNT/SUM/AVG/MIN/MAX)
- Subquery (alt sorgu): scalar, IN, EXISTS, correlated subquery ve performans farkı
- UNION / UNION ALL / INTERSECT / EXCEPT; INSERT/UPDATE/DELETE ve upsert (ON CONFLICT)
- SQL mantıksal yürütme sırası (FROM→WHERE→GROUP→HAVING→SELECT→ORDER) — neden ALIAS WHERE'de kullanılamaz

### İleri SQL: Window Functions, CTE ve Analitik Sorgular  `[advanced/browser]`
_Neden senior:_ Window functions ve CTE, junior'ı senior'dan ayıran sınır çizgisidir; neredeyse her DE/backend mülakatında çıkar. ROW_NUMBER/RANK/DENSE_RANK'ı ties (eşitlik) durumunda yanlış seçmek hatalı analitik üretir. Recursive CTE olmadan hiyerarşik veri (ağaç, organizasyon, BOM) sorgulanamaz.
- Window function nedir: OVER, PARTITION BY, ORDER BY — GROUP BY'dan farkı (satır kaybetmeden agregasyon)
- Ranking: ROW_NUMBER vs RANK vs DENSE_RANK — ties davranışı ve doğru seçim
- LAG/LEAD (önceki/sonraki satır), FIRST_VALUE/LAST_VALUE, running total (kümülatif toplam)
- Frame clause: ROWS vs RANGE BETWEEN, moving average (hareketli ortalama)
- CTE (WITH): okunabilirlik, subquery'e karşı tradeoff, materialization davranışı
- Recursive CTE: hiyerarşi/ağaç sorgulama (organizasyon şeması, kategori ağacı), sonsuz döngü koruması
- CASE WHEN ile pivot/koşullu agregasyon, NULLIF/COALESCE
- 'En çok satan ilk 3 / her grup içinde top-N' problemini window ile çözmek

### Index, Sorgu Planı ve Query Optimization  `[advanced/mixed]`
_Neden senior:_ Senior'ın asıl ayırt edici becerisi: yavaş sorguyu EXPLAIN ile teşhis edip doğru index'i koymak. Index'i bilmeden yazılan ORM kodu 100 satırda çalışır, 100.000'de çöker. 'Her şeye index' anti-pattern'i write performansını öldürür — senior bu dengeyi kurar.
- Index neden hızlandırır: B-tree mantığı (sıralı arama), full table scan vs index seek
- EXPLAIN / EXPLAIN ANALYZE okuma: scan tipi, cost, satır tahmini vs gerçek (sqlite browser, PostgreSQL Pro Mod)
- Composite (çok sütunlu) index ve leftmost-prefix kuralı; sütun sırası neden önemli
- Covering index (index-only scan) ve included columns
- PostgreSQL index türleri (Pro Mod): B-tree, GIN (jsonb/array/full-text), GiST (geo/nearest), BRIN (time-series/append-only), Hash
- Index'in maliyeti: write/INSERT/UPDATE yavaşlaması, disk, 'her şeye index' anti-pattern'i
- Optimizer istatistikleri (ANALYZE), kardinalite tahmini, neden planner yanlış plan seçer
- Yaygın yavaşlık nedenleri: WHERE'de fonksiyon/cast (index'i bozar), LIKE '%x', OR, implicit type cast, N+1

### Transaction, ACID, İzolasyon Seviyeleri ve Eşzamanlılık  `[advanced/mixed]`
_Neden senior:_ Para/stok/rezervasyon gibi her kritik sistemde transaction sınırını yanlış çizmek = veri bozulması. Senior izolasyon seviyelerinin trade-off'unu (dirty/non-repeatable/phantom read), MVCC'yi ve deadlock'tan kaçınmayı (tutarlı kilit sırası) bilmeli; bunlar mülakatta ve incident'ta ölçülür.
- Transaction nedir: BEGIN/COMMIT/ROLLBACK, atomiklik neden gerekir (banka transferi örneği)
- ACID açılımı: Atomicity, Consistency, Isolation, Durability — her birinin pratik karşılığı
- Eşzamanlılık anomalileri: dirty read, non-repeatable read, phantom read, lost update
- İzolasyon seviyeleri: READ UNCOMMITTED / READ COMMITTED / REPEATABLE READ / SERIALIZABLE — neyi engeller, performans bedeli
- MVCC (Multi-Version Concurrency Control): okuma yazmayı neden bloklamaz (PostgreSQL/InnoDB)
- Kilitler: row vs table lock, optimistic vs pessimistic locking, SELECT ... FOR UPDATE
- Deadlock: nasıl oluşur, tutarlı sıra ile kaçınma, transaction'ları kısa tutma
- Savepoint, nested transaction; uzun transaction'ın tehlikeleri (vacuum/bloat)

### Veri Modelleme, Normalizasyon ve Denormalizasyon  `[advanced/browser]`
_Neden senior:_ Şema tasarımı geri dönüşü en pahalı karardır. Senior, 3NF'i bilip ne zaman bilinçli denormalize edeceğini (OLTP vs OLAP), surrogate vs natural key'i, soft delete/audit pattern'lerini ve şema evrimini bilmeli. Yanlış model her sorguyu kalıcı olarak zorlaştırır.
- Fonksiyonel bağımlılık, redundancy (tekrar) ve update/insert/delete anomalileri
- Normal formlar: 1NF, 2NF, 3NF, BCNF — sade örneklerle 'neden'
- Denormalizasyon ne zaman doğru: okuma-ağırlıklı, analitik, raporlama tabloları
- OLTP vs OLAP: işlemsel vs analitik şema tasarım farkları
- Surrogate key vs natural key tradeoff; UUID vs auto-increment
- Çoktan-çoğa ilişkiler ve junction (ara) tablolar
- Audit pattern: created_at/updated_at, soft delete (is_deleted), versiyonlama
- JSON sütunları (jsonb): ne zaman relational, ne zaman semi-structured

### Python ile Veritabanı: DB-API, sqlite3 ve Bağlantı Yönetimi  `[intermediate/mixed]`
_Neden senior:_ ORM'e geçmeden önce ham katman: senior, SQL injection'a karşı parametre binding'i, connection/cursor yaşam döngüsünü, transaction yönetimini ve connection pooling'i bilmeli. ORM bunları gizler ama hata ayıklarken bu katmana inmek gerekir.
- Python DB-API 2.0 (PEP 249): connection, cursor, execute, fetchone/fetchall/fetchmany
- Parametre binding (?, %s, named) — SQL injection neden string-format ile DEĞİL bununla önlenir
- Transaction yönetimi: autocommit, commit/rollback, context manager (with) ile güvenli kullanım
- executemany, bulk insert performansı
- Connection pooling (Pro Mod): neden her istekte yeni bağlantı açmak yanlış, pool tuning
- sqlite3 özellikleri ve sınırları (tarayıcıda in-memory, kalıcılık Pro Mod'da)
- Row factory, dict cursor; tarih/zaman ve type adaptation
- Veri görüntüleme araçları (DB Browser for SQLite, pgAdmin, DBeaver) — Pro Mod

### SQLAlchemy 2.0: Core, ORM ve Unit of Work  `[advanced/promod]`
_Neden senior:_ SQLAlchemy gerçek backend'lerin standardı. 2.0'da Core ve ORM birleşti; senior her ikisini hibrit kullanmayı (CRUD için ORM, ağır sorgu/bulk için Core), Session lifecycle'ını, Unit of Work'ü ve eager/lazy loading ile N+1'i bilmeli. Yanlış session yönetimi sızıntı ve stale data üretir.
- Core vs ORM: ne zaman hangisi, 2.0'da select() birleşik API
- Engine, Connection, Session: yaşam döngüsü ve scope (session-per-request)
- Declarative model + Mapped[] type annotation (2.0 stili), relationship()
- Unit of Work: session.add/commit, identity map, dirty tracking, flush vs commit
- İlişki yükleme: lazy / selectin / joined / subquery loading ve N+1 problemini çözmek
- select(), where, join, group_by; hybrid_property, column_property
- Bulk operations ve Core'a düşmek (performans-kritik yollar)
- Bağlantı havuzu, transaction scope, exception/rollback pattern'leri

### Migration Disiplini: Alembic, Django ORM ve Zero-Downtime  `[advanced/promod]`
_Neden senior:_ Şema değişikliği üretimde en riskli operasyondur. Senior, autogenerate'in neyi kaçırdığını (data migration, index, enum), migration'ı versiyonlamayı ve özellikle zero-downtime (geriye uyumlu) şema değişimini bilmeli — yoksa deploy sırasında downtime/veri kaybı olur.
- Migration neden gerekir: şemayı kod gibi versiyonlamak, takım senkronizasyonu
- Alembic: revision, upgrade/downgrade, autogenerate ve sınırları (manuel düzeltme gereği)
- Data migration vs schema migration; geri alınabilir (reversible) migration yazmak
- Django ORM migration: makemigrations/migrate, model-driven yaklaşım, RunPython
- Alembic vs Django migrations: hangi ekosistemde hangisi
- Zero-downtime şema değişimi: expand-contract pattern, kolon ekleme/silme sırası, NOT NULL ekleme
- Büyük tabloda index/kolon eklemenin kilit etkisi (CREATE INDEX CONCURRENTLY)
- Migration çakışmaları ve takımda çözümü

### Django ORM Derinlemesine ve Performans Tuzakları  `[advanced/promod]`
_Neden senior:_ Django pazarda yaygın; ORM'i 'kolay' diye yüzeysel kullanmak en büyük performans katilidir. Senior N+1'i select_related/prefetch_related ile çözmeyi, lazy queryset'in ne zaman vurulduğunu, count() vs len() farkını ve annotate/aggregate ile DB'ye iş itmeyi bilmeli.
- QuerySet lazy evaluation ve cache: sorgu tam olarak ne zaman DB'ye gider
- N+1 problemi: select_related (JOIN, FK/OneToOne) vs prefetch_related (ayrı sorgu, M2M/reverse FK)
- select_related'in sessizce N+1'e düşmesi (kavrayamadığı ilişki) — senior tuzağı
- annotate / aggregate: hesabı Python'da değil DB'de yapmak; F() ve Q() ifadeleri
- count() vs len(), exists() vs if queryset, only()/defer()/values()
- Bulk: bulk_create/bulk_update, update() ile toplu güncelleme
- select_for_update ile kilitleme, transaction.atomic()
- django-debug-toolbar / query logging ile yavaş sorgu avı

### NoSQL Tanıtımı: Redis ve MongoDB — Ne Zaman, Neden  `[intermediate/promod]`
_Neden senior:_ Senior, 'her şeye RDBMS' veya 'her şeye Mongo' dogmasından uzak, doğru aracı seçer. Redis cache/queue/rate-limit pattern'lerini, MongoDB document modeling ve embed-vs-reference kararını, CAP/eventual consistency'yi kavramsal bilmeli — bunlar mimari kararlardır.
- NoSQL aileleri: key-value, document, column-family, graph — hangi problem için
- CAP teoremi, eventual consistency (sonunda tutarlılık), BASE vs ACID
- Redis: in-memory veri yapıları (string/hash/list/set/sorted set), TTL
- Redis pattern'leri: cache (cache-aside, invalidation), rate limiting, queue, distributed lock, pub/sub
- MongoDB: document modeli, koleksiyon, embed vs reference kararı
- MongoDB sorgulama: find, aggregation pipeline, index'ler
- Polyglot persistence: ilişkisel + NoSQL'i birlikte kullanma (örn. Postgres + Redis cache)
- NoSQL'in tuzakları: join yokluğu, transaction sınırları, denormalizasyon bedeli

### Veri Ambarı ve Dimensional Modeling (Star Schema, SCD)  `[advanced/browser]`
_Neden senior:_ Analitik/raporlama sistemlerinin omurgası dimensional modeling'dir. Senior; fact/dimension ayrımını, star vs snowflake'i, surrogate key'i ve özellikle SCD Type 2'yi (geçmişi koruyan versiyonlama) bilmeli — 'satış anındaki müşteri bölgesi' gibi sorular ancak böyle yanıtlanır.
- OLTP vs OLAP yeniden: data warehouse neden ayrı bir sistem
- Fact table (olçüm/olay) vs dimension table (bağlam: kim/ne/nerede/ne zaman)
- Star schema vs snowflake schema; grain (taneciklik) kavramı
- Surrogate key: dimension versiyonlarına fact'in nasıl bağlandığı
- Slowly Changing Dimensions: Type 1 (üzerine yaz) vs Type 2 (yeni satır + effective/end date) vs Type 3
- SCD Type 2 sorgulama: fact ile geçerli versiyonu join etme (time-travel)
- Kimball vs Inmon yaklaşımı, modern medallion (bronze/silver/gold) mimarisi
- Aggregate/rollup tabloları, materialized view kavramı

### ETL/ELT ve Veri Pipeline Tasarımı (Idempotency, Partitioning)  `[expert/promod]`
_Neden senior:_ Production pipeline'da en kritik kavram idempotency'dir: pipeline rerun edildiğinde veri ikilenmemeli. Senior; idempotent yükleme (MERGE/insert-overwrite), partition mantığı, incremental load, backfill ve failure recovery'yi bilmeli. Bunlar olmadan her hata manuel temizlik gerektirir.
- ETL vs ELT: dönüşümü nerede yapmalı (modern stack neden ELT'e kaydı)
- Idempotency: rerun güvenli pipeline neden şart, nasıl sağlanır
- Partition-overwrite / insert-overwrite pattern; MERGE/upsert ile ikilenme önleme
- Incremental load vs full refresh; watermark/high-water-mark, CDC (Change Data Capture) kavramı
- Partitioning: zaman/kategori bazlı bölme, rerun'u tek partition'a izole etme
- Backfill ve geç gelen (late-arriving) veri stratejisi
- Batch vs streaming işleme; exactly-once vs at-least-once semantiği
- Failure recovery, retry, dead-letter; pipeline gözlemlenebilirliği (observability)

### Orkestrasyon ve Transformasyon: Airflow ve dbt Tanıtımı  `[expert/promod]`
_Neden senior:_ Modern DE stack'inin merkezi: Airflow (orkestrasyon) + dbt (transformasyon + kalite). Senior; DAG/task bağımlılığı, idempotent task tasarımı, dbt model/test/contract'larını bilmeli. Cron-script ile pipeline yönetmek artık senior seviyesinde kabul edilmez.
- Orkestrasyon neden gerekir: bağımlılık, retry, scheduling, gözlemlenebilirlik
- Airflow: DAG, task, operator, dependency (>>), schedule_interval, idempotent task tasarımı
- Airflow: XCom, sensor, backfill/catchup, task-level retry ve alerting
- dbt: transformasyonu SQL+Jinja ile kod gibi yönetmek, model/ref/source
- dbt testleri: schema/data testleri, unit test (v1.8+), incremental modeller
- Data contracts: model contract ile şema/tip enforcement (CI'da breaking change yakalama)
- Airflow + dbt birlikte (Cosmos ile task-level görünürlük)
- Modern stack haritası: ingestion → warehouse → dbt → BI; data platform-as-product trendi

### Ölçek Kararı: Pandas, DuckDB, Dask ve PySpark Temelleri  `[expert/mixed]`
_Neden senior:_ Senior'ın ayırt edici becerisi: doğru ölçek aracını seçmek. Her şeye Spark kurmak (küçük veride overhead) ya da pandas'ı belleğe sığmayan veride zorlamak ikisi de hatadır. DuckDB (tek makine, GB-TB), Dask/Spark (cluster) ve lazy evaluation/shuffle maliyetini bilmek gerekir.
- Ölçek spektrumu: pandas (bellek-içi) → DuckDB (tek makine, 1GB-100GB) → Dask/PySpark (cluster)
- Neden pandas büyük veride çöker: bellek tavanı, tek-thread; vektörizasyon sınırları
- DuckDB: SQL motoru olarak analitik, Parquet üzerinde sorgu, pandas/Arrow entegrasyonu
- Lazy evaluation: transformasyon vs action, DAG oluşumu (Dask .compute(), Spark action)
- Partitioning sezgisi: partition boyutu (~100MB), çok az/çok fazla partition maliyeti
- Shuffle: neden pahalı (network), join/groupby'da partition yeniden dağıtımı
- PySpark temelleri: DataFrame API, transformation/action, broadcast join, predicate pushdown
- Dask: pandas'ı out-of-core ölçekleme; ne zaman Dask ne zaman Spark ne zaman DuckDB
- Columnar formatlar: Parquet/Arrow neden satır-bazlıdan hızlı; sıkıştırma ve pushdown

### Veri Madenciliği Teknikleri: Association Rules ve Anomaly Detection  `[advanced/browser]`
_Neden senior:_ Senior data-aware backend, 'sepet analizi', 'fraud/anomali tespiti' gibi klasik veri madenciliği problemlerini ve metriklerini bilmeli. Support/confidence/lift'i yanlış yorumlamak yanıltıcı 'içgörü' üretir; anomaly detection'da supervised olmayan yaklaşımları tanımak gerekir.
- Association rule mining: market basket analizi, support / confidence / lift metrikleri
- Apriori vs FP-Growth algoritmaları; mlxtend ile uygulama (tarayıcıda micropip)
- Lift'i doğru yorumlama: korelasyon vs nedensellik tuzağı
- Anomaly/outlier detection: istatistiksel (z-score, IQR) vs model-tabanlı
- Isolation Forest ve Local Outlier Factor (LOF) sezgisi (sklearn, n_jobs=1)
- Clustering ile keşif (k-means/DBSCAN) — segmentasyon ve anomali bağlamı
- Imbalanced data ve anomali: neden accuracy yanıltıcı, precision/recall/PR-curve
- Pratik kullanım: fraud, log anomali, kalite kontrol senaryoları

**Senior must-know:** Window functions (ROW_NUMBER/RANK/DENSE_RANK ties farkı, LAG/LEAD, frame clause) ve recursive CTE — neredeyse her DE/backend mülakatının ayırt edici sorusu; EXPLAIN/EXPLAIN ANALYZE planını okuyup doğru index'i koymak; composite index leftmost-prefix ve covering index; WHERE'de fonksiyon/cast'in index'i bozması; İzolasyon seviyeleri (dirty/non-repeatable/phantom read) + MVCC + deadlock'tan kaçınma (tutarlı kilit sırası, kısa transaction); transaction sınırını doğru çizmek; JOIN fan-out: çoklu join'in aggregate'i sessizce şişirmesi ve doğru çözümü; N+1 problemi ve çözümü: SQLAlchemy (selectin/joined loading), Django (select_related vs prefetch_related, ve select_related'in sessizce N+1'e düşmesi); Parametre binding ile SQL injection önleme (string-format ASLA); connection pooling; Zero-downtime şema değişimi (expand-contract), CREATE INDEX CONCURRENTLY, reversible migration; Dimensional modeling: star schema, surrogate key ve SCD Type 2 (geçmişi koruyan versiyonlama) ile time-travel sorgu; Idempotent pipeline: rerun'da ikilenme önleme (MERGE/insert-overwrite), partitioning, incremental load + backfill; Ölçek kararı: pandas → DuckDB → Dask/PySpark; lazy evaluation, shuffle maliyeti, Parquet/columnar; küçük veride Spark overhead'i; Normalizasyon (3NF/BCNF) VE bilinçli denormalizasyon (OLTP vs OLAP) tradeoff'u; NULL'ın üç değerli mantığı

**Çoğu kursun atladığı:** Çoğu kurs sadece INNER JOIN ve basit SELECT öğretir; window functions, recursive CTE ve SQL'in mantıksal yürütme sırasını (FROM→WHERE→GROUP→...→SELECT→ORDER) atlar — bu yüzden öğrenci 'alias neden WHERE'de çalışmıyor' bilmez; Index 'koy hızlanır' diye geçilir; EXPLAIN okuma, leftmost-prefix, covering index, ve özellikle index'in write maliyeti / 'her şeye index' anti-pattern'i öğretilmez; İzolasyon seviyeleri ve MVCC neredeyse hiçbir başlangıç/orta kursta yok; transaction sadece 'commit/rollback' olarak geçer, phantom read / lost update / deadlock hiç görülmez; ORM kursları CRUD gösterir ama N+1 problemini, lazy/eager loading'i ve Session/Unit-of-Work lifecycle'ını atlar — en yaygın production performans hatası tam burada; Migration'lar 'makemigrations + migrate' diye geçilir; autogenerate'in neyi kaçırdığı, data migration, ve zero-downtime/expand-contract pattern öğretilmez; NULL'ın üç değerli mantığı (= NULL neden çalışmaz, NOT IN + NULL tuzağı) ve aggregate'lerin NULL davranışı sessizce atlanır; Dimensional modeling ve özellikle SCD Type 2 çoğu 'veri bilimi' kursunda yoktur; öğrenci geçmişi koruyan veri ambarı tasarlayamaz; Idempotency — production veri mühendisliğinin en kritik kavramı — neredeyse hiçbir kursta açıkça öğretilmez; pipeline'lar 'çalışıyor' ama rerun'da veri ikiler; Ölçek araçları ya hiç ya da 'Spark = büyük veri' klişesiyle anlatılır; DuckDB'nin tek-makine TB-altı sweet-spot'u ve 'küçük veride Spark overhead' kararı öğretilmez; SQL injection'ın string-format yerine parametre binding ile önlenmesi ve connection pooling çoğu Python+DB kursunda atlanır; Denormalizasyonun ne zaman DOĞRU olduğu (OLTP vs OLAP) öğretilmez; öğrenci ya hep normalize eder ya da kuralsız denormalize eder; Veri madenciliğinde lift'in korelasyon-değil-nedensellik tuzağı ve imbalanced veride accuracy'nin yanıltıcılığı (precision/recall) atlanır

---
## Masaüstü GUI + Programlama Temelleri (CS altyapısı)

**Özet:** Bir senior Python geliştiricisi, GUI'yi "widget yerleştirme" seviyesinde değil; event-driven mimari, GUI thread tekliği, model/view ayrımı, arka plan iş parçacığı yönetimi (QThread/QThreadPool, Tkinter'da after/queue), durum yönetimi ve dağıtılabilir (signed/notarized) uygulama paketleme seviyesinde bilir. Aynı şekilde bir senior, dilin altındaki CS altyapısına sahiptir: hangi veri yapısının hangi big-O maliyetiyle çalıştığını bilir (CPython list/dict/set iç yapısı dahil), graf/ağaç/heap problemlerini tanır ve uygun algoritmayı seçer, sayı sistemleri / IEEE-754 float / Unicode-encoding (mojibake, normalizasyon) konusunda netliğe sahiptir, TCP/IP-HTTP-DNS-TLS'i kavramsal olarak doğru anlatır, process/thread/GIL/dosya sistemi/sanal bellek gibi OS kavramlarını Python davranışıyla ilişkilendirir. Bu domain'de senior beklentisi: "çalışıyor" değil, "neden çalışıyor, ne zaman çalışmaz, ölçeklendiğinde ne olur" sorularına cevap verebilmek. GUI çoğunlukla Pro Mod (yerel) gerektirir; CS temelleri tarayıcıda canlı öğretilebilir.

### Programlama ve Problem Çözme Temelleri (Pseudocode + Hesaplama Modeli)  `[beginner/browser]`
_Neden senior:_ Senior, koda dökmeden önce problemi parçalayabilmeli (decomposition), çözümü pseudocode/akış olarak ifade edebilmeli ve 'bilgisayar gerçekte ne yapıyor' (komut, bellek, durum) zihinsel modeline sahip olmalı. Bu altyapı olmadan ileri konular ezbere kalır.
- Hesaplama nedir: girdi → işlem → çıktı; durum (state) ve değişimin (mutation) zihinsel modeli
- Problem çözme yöntemi: problemi parçalara ayırma (decomposition), örüntü tanıma, soyutlama
- Pseudocode (sözde kod) yazımı: doğal dilden algoritmaya köprü
- Akış şeması ve algoritma adımlarını metne dökme
- Bellek modeli: değişken = etiketli kutu, referans vs değer kavramına ilk bakış
- Bir programın çalışma adımları: yorumlayıcı (interpreter) satır satır ne yapar
- Hata ayıklama düşüncesi: hipotez kur → test et → daralt (debugging zihniyeti)
- Küçük problemleri pseudocode + Python ile çözme (proje: sayı tahmin oyunu mantığı)

### Sayısal Sistemler, Bit/Byte ve Float Aritmetiğinin Gerçeği  `[intermediate/browser]`
_Neden senior:_ Senior, '0.1 + 0.2 == 0.3 neden False', 'bitwise flag neden kullanılır', 'neden int sınırsız ama float değil' gibi soruları açıklayabilmeli. IEEE-754 ve ikili sistem bilmeyen geliştirici para/ölçüm hesaplarında sessiz hatalar üretir.
- İkili (binary), onaltılık (hex), sekizlik (octal) sayı sistemleri ve dönüşümler
- Bit, byte, word; bir tamsayı bellekte nasıl saklanır
- İşaretli sayılar ve two's complement (ikiye tümleyen) mantığı
- Bitwise operatörler (&, |, ^, ~, <<, >>) ve gerçek kullanım (flag/mask/permission)
- Python int neden sınırsız (arbitrary precision) — diğer dillerden farkı
- IEEE-754 kayan nokta: float neden yaklaşıktır, 0.1+0.2 problemi
- decimal ve fractions modülleri: para/finans hesaplarında doğru yaklaşım
- Taşma (overflow), yuvarlama hatası ve karşılaştırmada math.isclose kullanımı

### Unicode, Encoding ve Metin İşlemenin Derinliği  `[intermediate/browser]`
_Neden senior:_ Senior, 'mojibake' (bozuk karakter), 'UnicodeDecodeError', dosya/ağ/DB arası encoding uyumsuzluklarını teşhis edip çözebilmeli. Türkçe karakter, emoji, normalizasyon bilmemek üretimde veri bozulmasına yol açar. (Fluent Python'un ayrı bir bölüm ayırdığı konu.)
- Karakter (character) vs byte: str ve bytes ayrımı (Python 3'ün temel kararı)
- Unicode code point, kod tablosu ve UTF-8 / UTF-16 / Latin-1 kodlamaları
- encode() / decode(): metin ↔ byte dönüşümü ve UnicodeDecodeError teşhisi
- Mojibake nasıl oluşur, neden Türkçe karakterler bozulur, nasıl onarılır
- Unicode normalizasyon (NFC/NFD) ve görsel olarak aynı ama farklı string sorunu
- Dosya açarken encoding parametresi, BOM, satır sonu (CRLF/LF) farkları
- Büyük/küçük harf (casefold), Türkçe i/İ tuzağı, sıralama (collation) farkındalığı
- Düzenli ifadeler (regex) ve Unicode ile metin işleme — pratik proje

### Algoritma Analizi ve Big-O (Karmaşıklık Düşüncesi)  `[intermediate/browser]`
_Neden senior:_ Senior, 'bu kod 10 elemanda çalışıyor ama 10 milyonda neden donuyor' sorusunu kodu çalıştırmadan görebilmeli. Big-O olmadan veri yapısı/algoritma seçimi tahmine kalır; mülakatların ve gerçek performans işinin ortak dili budur.
- Algoritma nedir, doğruluk (correctness) ve verimlilik (efficiency) ayrımı
- Asimptotik notasyon: Big-O, Big-Theta, Big-Omega kavramsal anlamı
- O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ) — sezgi ve gerçek örnekler
- Zaman vs alan (space) karmaşıklığı; en kötü/ortalama/en iyi durum
- Python işlemlerinin gizli maliyeti: list in vs set in, list.insert(0) maliyeti
- amortized (itfa edilmiş) maliyet: list append neden ortalama O(1)
- timeit / cProfile ile gerçek ölçüm ve Big-O tahminini doğrulama
- Bir algoritmanın karmaşıklığını adım sayarak çıkarma — uygulamalı analiz

### Temel Veri Yapıları: Diziler, Bağlı Listeler, Yığın, Kuyruk, Hash Tablosu  `[intermediate/browser]`
_Neden senior:_ Senior, Python'un list/dict/set'inin altında hangi CS veri yapısı olduğunu (dynamic array, hash table) ve ne zaman deque/heap/Counter gibi özelleşmiş yapı kullanacağını bilir. Doğru veri yapısı seçimi, optimizasyonun %80'idir.
- Dizi (array) vs bağlı liste (linked list): bellek düzeni ve erişim/ekleme maliyeti
- CPython list iç yapısı: dynamic array, over-allocation, neden O(1) append
- Yığın (stack, LIFO) ve kuyruk (queue, FIFO); collections.deque ile çift uçlu kuyruk
- Hash tablosu (hash table): hash fonksiyonu, çakışma (collision), neden O(1) arama
- CPython dict/set iç yapısı: hashable olma şartı, dict ekleme sırası (3.7+)
- Öncelik kuyruğu (priority queue) ve heap: heapq modülü, ne zaman kullanılır
- collections araç kutusu: Counter, defaultdict, OrderedDict, namedtuple
- Doğru yapıyı seçme: senaryo → veri yapısı eşleştirme (pratik kararlar)

### Arama, Sıralama ve Özyineleme (Recursion)  `[intermediate/browser]`
_Neden senior:_ Senior, kütüphane sıralamasının (Timsort) neden hızlı olduğunu, ne zaman binary search yapabileceğini (sıralı veri şartı) ve özyinelemeli bir problemi (divide & conquer) tanımayı bilir. Bu konular hem mülakat hem gerçek veri işleme için temeldir.
- Doğrusal arama vs ikili arama (binary search); ön koşul: sıralı veri
- bisect modülü ile sıralı listede O(log n) ekleme/arama
- Temel sıralama algoritmaları (bubble/insertion/selection) — öğretim amaçlı
- Verimli sıralama: merge sort, quicksort ve böl-ve-yönet (divide & conquer)
- Python sorted/list.sort: Timsort, kararlılık (stable), key ve reverse
- Özyineleme (recursion): taban durum (base case), yineleme adımı, çağrı yığını
- Özyineleme tuzakları: RecursionError, kuyruk özyinelemesi, memoization (functools.cache)
- Özyinelemeli problemler: faktöriyel, Fibonacci, dosya ağacı gezme — uygulama

### Ağaçlar ve Graflar (İleri Veri Yapıları)  `[advanced/browser]`
_Neden senior:_ Senior, hiyerarşik veriyi (dosya sistemi, DOM, org şeması) ağaç; ilişki/ağ verisini (sosyal ağ, yol bulma, bağımlılık) graf olarak modelleyebilir ve BFS/DFS ile gezebilir. Bu modelleme yetisi, gerçek sistem tasarımının çekirdeğidir.
- Ağaç (tree) terminolojisi: kök, düğüm, yaprak, derinlik, yükseklik
- İkili arama ağacı (BST): ekleme/arama/silme ve dengesizlik problemi
- Dengeli ağaçlar kavramı (AVL/Red-Black) ve neden gerekli — kavramsal
- Ağaç gezme: önce-derin (DFS) ve seviye sıralı (BFS), öz/yinelemeli
- Graf (graph): yönlü/yönsüz, ağırlıklı; komşuluk listesi vs matrisi gösterimi
- Graf gezme: BFS (en kısa yol, kademe), DFS (bağlı bileşen, döngü tespiti)
- Yol bulma sezgisi: Dijkstra fikri, topolojik sıralama (bağımlılık çözümü)
- Gerçek modelleme: bağımlılık grafı / yol bulma mini projesi

### Olay Güdümlü Programlama (Event-Driven) ve GUI Mimari Modeli  `[intermediate/browser]`
_Neden senior:_ Her GUI (ve birçok sunucu/async sistem) bir event loop (olay döngüsü) üzerinde çalışır. Senior, 'arayüz neden donuyor', 'callback ne zaman tetiklenir', 'main thread'i bloklamak ne demek' sorularını mimari düzeyde anlamalı — bu, GUI'nin tüm geri kalanının temelidir.
- İmperatif (sıralı akış) vs olay güdümlü (event-driven) programlama farkı
- Olay döngüsü (event loop): olay kuyruğu, dispatch, geri çağrı (callback)
- Olay (event), olay kaynağı, dinleyici (listener) ve işleyici (handler) kavramları
- GUI thread tekliği: arayüzü güncelleyen tek thread neden vardır
- Bloklama (blocking) sorunu: uzun işlem main thread'i neden dondurur
- Callback / observer deseni ve gevşek bağlama (decoupling)
- Durum (state) yönetimi: UI durumunu veriden türetme zihniyeti
- MVC / MVVM tanıtımı: arayüz–mantık–veri ayrımının amacı

### Tkinter ile Masaüstü Uygulama: Temelden Üretim Kalitesine  `[intermediate/promod]`
_Neden senior:_ Tkinter stdlib referansıdır; senior, hızlı bir araç/iç-pano (internal tool) için widget, layout, event ve state yönetimini doğru kurmalı. Asıl ayrım: geometry manager seçimi, ttk ile modern görünüm ve main thread'i bloklamadan uzun işi yürütme — çoğu kursun atladığı yer.
- Pro Mod kurulumu: Tkinter neden tarayıcıda yok (stdlib/WASM), yerel Python kurulumu
- Pencere, mainloop, widget'lar (Label/Button/Entry/Text/Listbox/Canvas)
- Geometry manager'lar: pack vs grid vs place — hangisi ne zaman, karıştırma tuzağı
- Olay bağlama: bind, event nesnesi, klavye/fare olayları, virtual event'ler
- ttk ve tema/stil (styling): klasik Tk'den modern görünüme geçiş
- StringVar/IntVar ve değişken izleme (trace) ile veri-UI senkronizasyonu
- Uzun işi dondurmadan yürütme: after(), thread + queue ile main thread'e dönüş
- Çok pencereli yapı, Menu, dialog'lar; uygulama mimarisi (sınıf tabanlı düzen)
- Mini proje: gerçek bir CRUD masaüstü aracı (sqlite ile)

### PyQt5/PySide6 ile Profesyonel GUI: Signals, Model/View ve Threading  `[advanced/promod]`
_Neden senior:_ Ciddi masaüstü ürünler Qt iledir. Senior; signal/slot mekanizmasını, Model/View mimarisini (büyük veriyi performanslı gösterme) ve en kritiği Qt'de güvenli threading'i (QThread/QThreadPool, GUI'ye sadece sinyalle dokunma) bilmeli. Yanlış threading = segfault; çoğu eğitim bunu yüzeysel geçer.
- PyQt5 vs PySide6: lisans/API farkları, neden PySide6 (resmi Qt for Python)
- QApplication, event loop (exec), widget hiyerarşisi ve parent-child bellek yönetimi
- Signal & Slot mekanizması: gevşek bağlama, @Slot dekoratörü, connection type'lar
- Layout sistemi (QVBoxLayout/QGridLayout), sizePolicy, responsive arayüz
- Qt Designer / .ui dosyaları vs koddan UI; ne zaman hangisi
- Model/View mimarisi: QAbstractItemModel, büyük veri setini performanslı gösterme
- Threading kuralı: GUI'ye sadece main thread dokunur — QThread (worker/moveToThread)
- QThreadPool + QRunnable: çok sayıda kısa görev; thread-safety ve sinyalle veri taşıma
- Sinyal referans tuzağı (kopya değil referans), QTimer, kaynak yönetimi
- Stil (QSS), ikon/asset paketleme; orta ölçekli uygulama mimarisi projesi

### Masaüstü Uygulama Paketleme ve Dağıtım (PyInstaller + İmzalama)  `[advanced/promod]`
_Neden senior:_ Bir GUI'yi yazmak işin yarısı; kullanıcının makinesinde Python olmadan çalışan, imzalı/notarize edilmiş bir dağıtım üretmek diğer yarısı. Senior, hidden import, data dosyası, antivirüs/SmartScreen ve macOS notarization sorunlarını çözebilmeli — gerçek 'ship etme' becerisi.
- Dondurma (freezing) nedir: PyInstaller nasıl çalışır, onefile vs onedir farkı
- Spec dosyası, hidden imports, datas/binaries ve eksik bağımlılık teşhisi
- Platform başına paketleme (cross-compile yok): Windows/macOS/Linux ayrı build
- Boyut küçültme, başlangıç hızı, antivirüs/Windows SmartScreen yanlış pozitifleri
- Windows: .exe, ikon, sürüm bilgisi, installer (Inno Setup) tanıtımı
- macOS: .app bundle, Info.plist, code signing ve notarization (Gatekeeper)
- Linux: AppImage / dağıtım paketi yaklaşımları
- Sürümleme, otomatik güncelleme stratejisi ve CI ile çok platform build (kavramsal)
- Bir Qt/Tkinter uygulamasını uçtan uca paketleyip dağıtma projesi

### İşletim Sistemi Kavramları: Process, Thread, GIL ve Bellek  `[advanced/browser]`
_Neden senior:_ Senior, 'neden threading CPU işini hızlandırmıyor (GIL)', 'process vs thread ne zaman', 'bellek nasıl yönetiliyor', 'dosya/handle sızıntısı' sorularını OS düzeyinde anlamalı. Bu, doğru eşzamanlılık (concurrency) ve performans kararlarının önkoşuludur.
- İşletim sistemi ne yapar: process (süreç), planlama (scheduling), bağlam değiştirme
- Process vs thread: ayrı bellek vs paylaşımlı bellek, ne zaman hangisi
- Python GIL (Global Interpreter Lock): neden var, CPU-bound vs I/O-bound etkisi
- threading vs multiprocessing vs asyncio: hangi iş için hangisi (karar tablosu)
- Yarış durumu (race condition), kilit (lock), deadlock; paylaşımlı duruma erişim
- Bellek yönetimi: stack vs heap, referans sayma + garbage collection, döngüsel referans
- Sanal bellek, sayfalama (paging), bellek sızıntısı belirtileri ve tracemalloc
- Dosya tanıtıcıları (file descriptors), standart akışlar, ortam değişkenleri, exit code
- free-threading (3.13+ no-GIL) farkındalığı: 2026 manzarası, neden varsayılan değil

### Ağ Temelleri: TCP/IP, HTTP, DNS, TLS (Kavramsal Derinlik)  `[advanced/browser]`
_Neden senior:_ GUI/web/scraping/her dağıtık sistem ağ üzerinden konuşur. Senior, bir isteğin tarayıcıdan sunucuya yolculuğunu (DNS → TCP → TLS → HTTP) açıklayabilmeli, timeout/retry/status code'ları doğru yorumlayabilmeli ve socket/HTTP katmanlarını ayırabilmeli. Hata teşhisinin temeli budur.
- Ağ katmanları: TCP/IP 4-katman modeli ve OSI ile ilişkisi (kavramsal)
- IP adresi, port, paket; TCP (güvenilir, sıralı) vs UDP (hızlı, garantisiz)
- TCP el sıkışma (handshake), bağlantı yaşam döngüsü, socket kavramı
- DNS: alan adı → IP çözümleme, kayıt türleri, önbellek (cache) ve TTL
- HTTP/HTTPS: istek/yanıt, metotlar, status kodları, header, çerez (cookie)
- TLS/SSL: şifreleme el sıkışması, sertifika, neden HTTPS güvenli (kavramsal)
- Python ile: socket (alt seviye) vs requests/httpx (üst seviye) ayrımı
- Timeout, yeniden deneme (retry), backoff; ağ hatalarını doğru ele alma
- REST API tüketme, JSON, rate limit; basit bir API istemcisi projesi

### Dosya Formatları, Serileştirme ve Veri Kalıcılığı Altyapısı  `[intermediate/browser]`
_Neden senior:_ Senior, veriyi diske/ağa güvenli ve uyumlu biçimde yazıp okuyabilmeli: hangi format ne zaman (CSV/JSON/Parquet/binary), serileştirmenin riskleri (pickle güvenliği), büyük dosyayı belleğe sığdırmadan akışla (streaming) işleme. Veri taşımanın günlük gerçeği bu.
- Metin (text) vs ikili (binary) dosya; satır sonu ve encoding tekrar gözden
- Yapılandırılmış formatlar: CSV, TSV, JSON, JSONL ve ne zaman hangisi
- Yapılandırma formatları: TOML (pyproject), YAML, INI — kullanım yerleri
- Serileştirme (serialization): pickle nedir, güvenlik riski (asla güvenilmeyen pickle açma)
- İkili/sütunlu formatlar: Parquet/Feather neden büyük veride hızlı (kavramsal)
- Büyük dosyayı akışla işleme (streaming/generator) — belleğe sığdırmadan
- Sıkıştırma (gzip/zip), arşiv ve dosya bütünlüğü (hash/checksum)
- Atomik yazma, geçici dosya, dosya kilidi; veri bozulmasını önleme — proje

**Senior must-know:** GUI'de tek bir GUI thread vardır ve UI'ye yalnızca o thread dokunabilir; uzun iş arka plana alınmazsa arayüz donar (Tkinter: after/queue, Qt: QThread/QThreadPool + sinyal); Qt signal/slot ile thread'ler arası veri taşırken nesne referansla geçer (kopya değil) ve QStandardItemModel gibi yapılar thread-safe değildir — yanlış kullanım segfault üretir; PyInstaller cross-compile yapamaz: her hedef OS için ayrı build; macOS'ta code signing + notarization, Windows'ta SmartScreen/antivirüs yanlış pozitifleri gerçek dağıtım problemleridir; Big-O ile veri yapısı seçimini ilişkilendirme: list in (O(n)) vs set/dict in (O(1)), list.insert(0) (O(n)) vs deque, sıralı veride bisect/binary search; CPython iç yapıları: list = dynamic array (amortized O(1) append), dict/set = hash table (hashable şartı, 3.7+ sıralı dict); IEEE-754 float yaklaşıktır (0.1+0.2 != 0.3); para için decimal/fractions, karşılaştırmada math.isclose; str (Unicode code point) vs bytes ayrımı; encode/decode, UTF-8, mojibake ve UnicodeDecodeError teşhisi, Unicode normalizasyon (NFC/NFD); GIL nedeniyle threading CPU-bound işi hızlandırmaz; CPU-bound → multiprocessing, I/O-bound → threading/asyncio (doğru concurrency seçimi); Bir HTTP isteğinin tam yolu: DNS çözümleme → TCP handshake → TLS → HTTP istek/yanıt; status code, timeout, retry/backoff'u doğru yorumlama; Graf/ağaç modelleme ve BFS/DFS: hiyerarşik/ilişkisel veriyi tanıyıp uygun gezme algoritmasını seçme (dosya ağacı, bağımlılık, en kısa yol); pickle güvenlik riski: güvenilmeyen kaynaktan pickle açmak kod çalıştırır; veri kalıcılığında format seçimi (CSV/JSON/Parquet) ve streaming

**Çoğu kursun atladığı:** GUI eğitimleri threading'i atlar: arayüz donmasının nedeni (main thread bloklama) ve doğru çözümü (Tkinter after/queue, Qt QThread/QThreadPool) çoğu kursta hiç gösterilmez; Qt'de thread-safety ve sinyal-referans tuzağı (kopya değil referans), model thread-safe değil — neredeyse hiçbir başlangıç eğitimi değinmez; Paketleme ve dağıtım (PyInstaller, code signing/notarization, hidden imports) genelde tamamen atlanır; 'çalışan kod' ile 'kullanıcıya ship edilebilir uygulama' arasındaki uçurum öğretilmez; Big-O çoğu zaman teorik anlatılır ama Python'un kendi işlemlerinin gizli maliyetiyle (list vs set membership, insert(0), string concatenation in loop) ilişkilendirilmez; CPython iç yapıları (list = dynamic array, dict = hash table, over-allocation, amortized cost) atlanır; 'neden hızlı/yavaş' açıklanmaz; IEEE-754 float davranışı ve decimal/fractions gerekliliği genelde gösterilmez; öğrenci üretimde sessiz hesap hatalarıyla tanışır; Unicode/encoding derinliği (bytes vs str, mojibake, normalizasyon, Türkçe i/İ tuzağı) yüzeysel geçilir; Fluent Python'un ayrı bölüm ayırdığı bu konu kurslarda yoktur; GIL'in concurrency seçimine etkisi (threading neden CPU işini hızlandırmaz) çoğu kursta yanlış veya eksik anlatılır; Ağ temelleri (DNS/TCP/TLS/HTTP'nin bir araya gelişi, socket vs requests katman ayrımı, timeout/retry) kavramsal olarak atlanır; doğrudan 'requests.get' öğretilir; Process vs thread vs asyncio karar mantığı, bellek modeli (stack/heap, GC, döngüsel referans, sızıntı teşhisi) genelde hiç ele alınmaz; Olay güdümlü programlamanın genel modeli (event loop, callback, MVC/MVVM) bir mimari kavram olarak öğretilmez; widget kodu ezbere yazdırılır; Özyinelemede çağrı yığını, RecursionError, memoization ve graf/ağaç gezmeyle bağlantı genelde eksik kalır

---
## Python Standart Kutuphane + Temel Ekosistem (collections, itertools, functools, dataclasses/pydantic/attrs, enum, datetime/zoneinfo, pathlib, re, logging, CLI, serileştirme, subprocess, OS, kripto)

**Özet:** Bir senior Python muhendisinden beklenen sey "stdlib'i hatirlamak" degil, dogru araci dogru problemde refleksle secebilmektir. Senior; bir veri akisini gordugunde "bu bir Counter/defaultdict mi, deque mi, namedtuple mi?" diye dusunmeden bilir; itertools/functools ile bellek-verimli pipeline kurar; dataclass/attrs/pydantic arasindaki guven-siniri (trust boundary) ayrimini yapar; regex'i catastrophic backtracking olmadan yazar; logging'i print yerine dictConfig + QueueHandler ile production-grade kurar; datetime'i naive/aware ve zoneinfo bilinciyle kullanir; subprocess'i shell=True olmadan guvenli cagirir; secrets vs random ve hashlib (constant-time karsilastirma) farkini bilir. Kritik olan: stdlib araclarinin CPython implementasyon detaylarini (hash tablosu, deque'nin O(1) iki uclu yapisi, lru_cache'in thread-safety'si, GIL ve free-threading) ve "ne zaman 3rd-party'ye gecilir" kararini bilmek. Cogu kurs bu araclarin SOZDIZIMINI ogretir; senior seviye onlarin NE ZAMAN/NEDEN ve PERFORMANS/GUVENLIK karakterini gerektirir. Uygulamanin neredeyse tamami tarayicida (Pyodide) calisir cunku stdlib agir native bagimlilik tasimaz; sadece gercek subprocess, true multiprocessing, OS sinyalleri ve free-threading Pro Mod gerektirir.

### collections: Dogru Veri Yapisini Refleksle Secmek  `[intermediate/browser]`
_Neden senior:_ Senior, bir problemde 'dict.get(k, 0)+1' yazmak yerine refleksle Counter'a uzanir; LRU/kuyruk gorunce deque'yi, gruplama gorunce defaultdict(list)'i secer. Bu secimler hem okunabilirligi hem de O(1) vs O(n) performans karakterini belirler. Yanlis yapi secimi (orn. list.pop(0)) gizli O(n) bug'lari yaratir.
- defaultdict: factory mantigi, defaultdict(list/set/int), nested defaultdict tuzaklari ve pickle/JSON serileştirme sorunlari
- Counter: most_common, aritmetik (+ - & |), elements(), total(), oy sayma/frekans/n-gram patternleri
- deque: O(1) appendleft/popleft, maxlen ile sliding window ve rolling buffer, thread-safe kuyruk olarak kullanimi
- namedtuple: _fields, _replace, _asdict, defaults; neden hala dataclass yerine tercih edilir (immutability + tuple uyumlulugu)
- OrderedDict: dict'in 3.7+ siralamasindan sonra hala gerekli oldugu yerler (move_to_end, popitem(last=False), == karsilastirma semantigi)
- ChainMap: katmanli config/scope cozumlemesi, child/parents, maps listesi mutasyonu
- list.pop(0) anti-pattern'i vs deque: gizli O(n) ve neden interview'da sorulur

### itertools: Bellek-Verimli Veri Pipeline'lari (Lazy Evaluation)  `[advanced/browser]`
_Neden senior:_ Senior, milyonlarca satirlik veriyi listeye yiyip MemoryError almak yerine itertools ile lazy pipeline kurar. islice/chain/groupby ile bellek O(1) kalir. Bu, 'Functional Python' ve veri muhendisliginin temelidir; cogu junior bunu hic kullanmaz, senior'dan beklenir.
- Sonsuz iteratorler: count, cycle, repeat ve islice ile guvenli kesme
- Birlestirme: chain, chain.from_iterable, zip_longest, tee (ve tee'nin bellek tuzagi)
- groupby: ON KOSUL olarak siralama gerekligi (en sik yapilan hata), key fonksiyonu, SQL GROUP BY ile farki
- Kombinatorik: product (ic ice donguleri duzlestirme), permutations, combinations, combinations_with_replacement
- Filtreleme: takewhile, dropwhile, filterfalse, compress, starmap
- accumulate: kumulatif toplam/carpim, ozel fonksiyon (max ile running-max), reduce ile farki
- batched (3.12+): sabit boyutlu chunk'lara bolme, eski grouper recipe'inin yerini almasi
- itertools recipes: more-itertools'a kopru, pairwise (3.10+), flatten, unique_everseen

### Iterator & Generator Protokolu Derinlemesine  `[advanced/browser]`
_Neden senior:_ Senior, __iter__/__next__ ve generator'lari sadece kullanmaz; lazy evaluation, StopIteration semantigi, generator delegasyonu (yield from) ve bellek profilini bilir. itertools ve async'in temeli budur. 'Generator vs list comprehension ne zaman' karari production bellek davranisini belirler.
- Iterable vs Iterator ayrimi, iter()/next(), StopIteration ve sentinel ile iter(callable, sentinel)
- Generator fonksiyonlari, generator expression, bellek profili (list comp ile karsilastirma)
- yield from: alt-generator delegasyonu, dis kaynaklarin zincirlenmesi
- Generator'lardan coroutine'e: send(), throw(), close() ve klasik coroutine deseni
- Lazy pipeline tasarimi: jeneratorleri zincirleyerek ETL akisi kurma
- contextlib.contextmanager: generator-tabanli context manager yazimi

### functools: Yuksek Mertebeli Fonksiyonlar ve Onbellekleme  `[advanced/browser]`
_Neden senior:_ lru_cache/cache yanlis kullanildiginda bellek sizinti veya stale-data bug'i yaratir; singledispatch ile type-based dispatch, partial ile API adaptasyonu senior'in gunluk araclari. cached_property ve wraps olmadan yazilan dekoratorler metadata'yi bozar. Bunlar 'Pythonic' kod ile amator kod arasindaki cizgidir.
- lru_cache / cache (3.9+): maxsize, typed, cache_info(), cache_clear(); hashable argüman zorunlulugu ve mutable default tuzagi
- lru_cache bellek tuzagi: instance metodlarinda lru_cache ve self referansi ile bellek sizintisi (GC sorunu)
- cached_property: lru_cache'ten farki, thread-safety, __dict__ etkilesimi ve __slots__ ile catismasi
- partial / partialmethod: argüman dondurma, callback/API adaptasyonu, partial vs lambda okunabilirligi
- reduce: ne zaman kullanilir/kacinilir, baslangic degeri, sum/any/all ile karsilastirma
- singledispatch / singledispatchmethod: tip-bazli dispatch, register, isinstance zincirine alternatif (Open/Closed)
- wraps / update_wrapper: dekoratorde __name__/__doc__/__wrapped__ korumasi, introspection bozulmasi
- total_ordering: tek karsilastirma metodundan tum operatorleri turetme ve performans notu
- cmp_to_key: eski stil karsilastirici fonksiyonlari key'e cevirme

### Dekorator Ustaligi ve Closure'lar  `[advanced/browser]`
_Neden senior:_ Dekorator, framework'lerin (Flask route, pytest fixture, retry, cache) bel kemigidir. Senior; parametreli dekorator, sinif dekoratoru, stacking sirasi ve closure/late-binding tuzaklarini bilmeden orta-buyuk kod tabanini okuyamaz. functools.wraps olmadan yazilan kod debugging'i imkansizlastirir.
- Closure mekanigi, nonlocal, late-binding closure tuzagi (dongude lambda)
- Fonksiyon dekoratoru iskeleti, *args/**kwargs ile sarmalama, wraps zorunlulugu
- Parametreli dekorator (3 katmanli) ve fonksiyon-veya-parametre alabilen esnek dekorator
- Sinif tabanli dekorator (__call__) ve stateful dekoratorler (cagri sayaci, retry-state)
- Dekorator stacking sirasi ve uygulama yonu
- Pratik dekoratorler: timing, retry-with-backoff, rate-limit, deprecation, validate-types

### dataclasses: Modern Veri Modelleme  `[intermediate/browser]`
_Neden senior:_ dataclass, namedtuple/dict-yumagi yerine gecmis modern standarttir. Senior; frozen, slots, field(default_factory), __post_init__, order ve mutable-default tuzagini bilir. Yanlis kullanim (mutable default, eq/hash catismasi) sinsi bug'lar yaratir. Pydantic/attrs karari icin once stdlib'in nereye kadar yettigini bilmek sart.
- @dataclass anatomisi: otomatik __init__/__repr__/__eq__, field tanimlama
- Mutable default tuzagi ve field(default_factory=list/dict) zorunlulugu
- frozen=True (immutability + hashability), eq/order, __hash__ uretim kurallari
- slots=True (3.10+): bellek tasarrufu, __dict__ kaybi, inheritance etkilesimi
- __post_init__: turetilmis alanlar, validasyon, InitVar ile init-only parametreler
- field() detaylari: repr, compare, kw_only (3.10+), metadata, default vs default_factory
- asdict/astuple, replace(), kalitim ve alan sirasi kurallari
- dataclass ne zaman YETMEZ: validasyon/coercion/serileştirme ihtiyaci -> attrs/pydantic'e gecis sinyali

### pydantic v2 & attrs: Guven Siniri ve Validasyon  `[advanced/browser]`
_Neden senior:_ Senior, 'trust boundary' (API/DB/kullanici girdisi) ile ic veri yapisini ayirir: disardan gelen her sey pydantic ile dogrulanir/coerce edilir, ic-yapilar dataclass/attrs olur. Bu ayrimi yapmamak production'da en sik veri-bozulmasi/guvenlik bug'i kaynagidir. pydantic v2'nin Rust core'u ve attrs'in slots/cattrs hat performansi bilinmesi gereken trade-off'lardir.
- Karar matrisi: dataclass (ic, validasyonsuz) vs attrs (ic, hizli+validator) vs pydantic (sinir, coercion+JSON)
- pydantic v2: BaseModel, field validation, model_validator, field_validator, computed_field
- pydantic v2 tip coercion semantigi (strict vs lax mode), ValidationError yapisi, model_dump/model_validate
- pydantic Settings (env/config yonetimi) ve uygulama konfigurasyonu icin kullanimi
- pydantic v1 -> v2 migration tuzaklari ve performans (Rust core) farki
- attrs: @define, field(), validators, converters, slots-default; cattrs ile (de)serileştirme
- Trust boundary mimarisi: disari pydantic, ice attrs/dataclass; ve gereksiz pydantic kullaniminin performans bedeli

### enum: Sabitleri Dogru Modellemek  `[intermediate/browser]`
_Neden senior:_ Magic-string/magic-number senior kod tabaninda kabul edilmez; durum makineleri, flag'ler ve sabit kumeleri enum ile modellenir. IntEnum/StrEnum/Flag arasindaki secim API tasarimini ve geriye-uyumlulugu etkiler. auto(), unique ve __members__ introspection bilinmesi gerekenlerdir.
- Enum temeli: uye tanimlama, .name/.value, identity karsilastirma, iterasyon, __members__
- auto(), @unique, _generate_next_value_, takma ad (alias) uyeleri
- IntEnum / StrEnum (3.11+): JSON/DB uyumlulugu, ne zaman tercih edilir, riskleri
- Flag / IntFlag: bit-bayrakli izinler, |, &, in, auto() ile bit atama
- Fonksiyonel API, ozel metodlar ekleme, enum'da metod/property tanimlama
- StrEnum vs (str, Enum) farki ve serileştirme davranisi, sentinel/durum-makinesi deseni

### datetime, zoneinfo ve Zaman Dogru Yapilmasi  `[advanced/browser]`
_Neden senior:_ Tarih/saat, production'da en cok bug ureten alanlardan biridir. Senior; naive vs aware ayrimini, DST gecislerini, UTC-her-yerde prensibini ve zoneinfo (3.9+, pytz'nin yerini aldi) kullanimini bilir. ISO 8601, monotonic clock ve epoch donusumleri olmazsa olmazdir.
- naive vs aware datetime: en kritik ayrim; tzinfo'nun rolu ve karsilastirma hatalari
- zoneinfo (3.9+): IANA tz database, ZoneInfo, neden pytz ARTIK kullanilmaz
- UTC-her-yerde prensibi: depola UTC, goster lokal; astimezone donusumleri
- DST tuzaklari: var olmayan/iki kez var olan saatler, fold attribute
- strftime/strptime format kodlari, ISO 8601, datetime.fromisoformat (3.11 genisletmeleri)
- timedelta aritmetigi, relativedelta (dateutil) ihtiyaci, ay/yil ekleme problemi
- time.monotonic vs time.time vs perf_counter: sure olcumu icin dogru saat secimi
- Unix epoch, timestamp() donusumleri, calendar ve is gunu hesaplari

### pathlib & Dosya Sistemi (os, shutil, tempfile, glob)  `[intermediate/mixed]`
_Neden senior:_ Senior, os.path string-yumagi yerine pathlib'in nesne tabanli API'sini kullanir; cross-platform yol problemlerini (Windows/POSIX) bilir. tempfile ile guvenli gecici dosya, shutil ile atomik kopya/tasima, glob ile desen eslestirme gunluk islerdir. Yaris kosulu (TOCTOU) ve atomik yazma senior bilgisidir.
- pathlib Path: / operatoru, .parent/.name/.stem/.suffix/.parts, with_suffix/with_name
- Path metodlari: exists, is_file/is_dir, glob/rglob, iterdir, read_text/write_text, mkdir(parents, exist_ok)
- pathlib vs os.path: ne zaman hangisi, PurePath ve cross-platform yol mantigi
- os: environ, getcwd/chdir, os.walk, os.scandir (DirEntry, performans), file descriptor temeli
- shutil: copy/copy2/copytree, move, rmtree, disk_usage, which, make_archive
- tempfile: TemporaryFile, NamedTemporaryFile, TemporaryDirectory, mkstemp guvenligi
- Atomik dosya yazma deseni (temp + os.replace) ve TOCTOU yaris kosulu
- glob/fnmatch desen eslestirme; pathlib.glob ile farki

### re: Regex Ustaligi (Catastrophic Backtracking Dahil)  `[advanced/browser]`
_Neden senior:_ Regex'i 'calisti gitti' seviyesinde yazan junior, catastrophic backtracking ile ReDoS guvenlik acigi acar. Senior; non-greedy, named group, lookahead/lookbehind, compile+VERBOSE, ve ne zaman regex YERINE parser kullanilacagini bilir. Bu hem performans hem guvenlik konusudur.
- Temel metakarakterler, karakter siniflari, quantifier'lar, anchor'lar, escaping ve raw string
- Gruplama: yakalayan grup, (?:...) yakalamayan grup, named group (?P<name>) ve geri-referans
- Greedy vs lazy (non-greedy *? +? ??), neden lazy cogu zaman dogrudur
- Lookahead/lookbehind (?=...) (?!...) (?<=...) (?<!...) ve sabit-genislik kisiti
- re fonksiyonlari: match vs search vs fullmatch, findall vs finditer, sub (callback ile), split
- re.compile + flags (IGNORECASE, MULTILINE, DOTALL, VERBOSE/X ile okunabilir regex)
- Catastrophic backtracking / ReDoS: nested quantifier tuzagi, neden olusur, atomic-group eksikligi, regex linter
- Regex'in SINIRLARI: HTML/JSON/dengeli parantez icin regex yerine parser kullanmak

### logging: Production-Grade Loglama (print Degil)  `[advanced/mixed]`
_Neden senior:_ print ile debug eden bir muhendis senior degildir. Senior; logger hiyerarsisi, propagation, dictConfig, structured logging (JSON), QueueHandler ile non-blocking I/O ve cift-handler/yinelenen-log anti-pattern'ini bilir. Bu, observability ve incident response'un temelidir.
- Neden print degil logging: seviyeler (DEBUG/INFO/WARNING/ERROR/CRITICAL), lazy %-formatlama
- Logger hiyerarsisi: getLogger(__name__), propagation, root logger ve 'cift log' anti-pattern'i
- Handler/Formatter/Filter mimarisi: StreamHandler, FileHandler, RotatingFileHandler, TimedRotatingFileHandler
- logging.config.dictConfig: declarative production konfigurasyonu, disable_existing_loggers tuzagi
- Structured/JSON logging: extra={}, LoggerAdapter, contextvars ile request-scoped baglam
- QueueHandler + QueueListener: I/O'yu uygulama thread'inden ayirma, non-blocking loglama
- exception logging: logger.exception, exc_info, stack_info; hassas veri sizdirmama (PII)
- structlog'a kopru: ne zaman stdlib yetmez, processor pipeline mantigi (ekosistem)

### CLI Gelistirme: argparse, click, typer  `[intermediate/mixed]`
_Neden senior:_ Senior, ic araclari ve otomasyon scriptlerini profesyonel CLI olarak paketler. argparse stdlib temelidir; click/typer modern ergonomi saglar. subcommand, env-var, exit-code, --help UX ve type-coercion bilinmesi gerekenlerdir. Pyodide'de I/O sinirli oldugundan calisan ornekler mixed.
- argparse: ArgumentParser, add_argument (type, default, choices, nargs, action), required vs optional
- argparse ileri: subparsers (subcommand), mutually exclusive group, custom type/action, parents
- Exit code semantigi (0 basari, !=0 hata), sys.argv, sys.exit, stderr'e yazma
- click: @command/@option/@argument, type coercion, prompt, context, command group
- typer: type-hint tabanli CLI, otomatik --help, Annotated ile metadata, click uzerine kurulu olmasi
- CLI UX: anlamli --help, env-var fallback, dogru exit-code, idempotency
- Hangisi ne zaman: stdlib-only (argparse) vs zengin (click/typer) karar kriteri

### Serileştirme: json, csv, pickle (ve Guvenlik)  `[intermediate/browser]`
_Neden senior:_ Veri exchange'in temeli. Senior; json'da custom encoder/decoder, csv'de dialect/quoting/encoding bombasini, ve EN ONEMLISI pickle'in arbitrary-code-execution guvenlik riskini bilir. 'Guvenilmeyen pickle yukleme' klasik bir RCE acigidir.
- json: dumps/loads, default= custom encoder, object_hook custom decoder, ensure_ascii, indent, sort_keys
- json ile datetime/Decimal/dataclass serileştirme problemi ve cozumleri
- csv: reader/writer, DictReader/DictWriter, dialect, quoting, newline='' zorunlulugu, encoding tuzaklari
- csv buyuk dosya: iteratif okuma, bellek yonetimi, Sniffer ile dialect tespiti
- pickle: protocol surumleri, __reduce__, neyin picklenebilecegi (lambda/closure picklenmez)
- pickle GUVENLIK: guvenilmeyen veriyi ASLA yukleme (RCE), alternatif olarak json/JSON Schema
- Format secimi: insan-okur (json/toml) vs hizli-Python-ici (pickle) vs tablo (csv/parquet)

### Konfigurasyon: configparser, tomllib, ortam degiskenleri  `[intermediate/browser]`
_Neden senior:_ 12-factor app prensibinde config koddan ayrilir. Senior; tomllib (3.11+, pyproject.toml standardi), env-var, ve pydantic-settings ile katmanli config yonetimini bilir. Hangi formatin nerede (INI/TOML/JSON/env) kullanilacagi bir tasarim kararidir.
- tomllib (3.11+): TOML parse, pyproject.toml ekosistemi, neden YAML yerine TOML standartlasti, yazma destegi olmamasi
- configparser: INI okuma/yazma, interpolation, DEFAULT bolumu, type donusumu (getint/getboolean)
- Ortam degiskenleri: os.environ, os.getenv default, .env dosyalari (python-dotenv ekosistem)
- Katmanli config: default < dosya < env < CLI; ChainMap veya pydantic-settings ile birlestirme
- Sirlarin (secret) config'ten ayrilmasi, hardcode anti-pattern'i, 12-factor prensibi
- Format karari: TOML vs YAML vs JSON vs INI vs env trade-off'lari

### subprocess & Sistem Entegrasyonu (os, sys, signal)  `[advanced/promod]`
_Neden senior:_ Senior, dis programlari/araclari Python'dan guvenli cagirir. shell=True ile shell-injection klasik bir guvenlik acigidir. run vs Popen, pipe, timeout, deadlock ve exit-code yonetimi bilinmesi gerekenlerdir. Gercek process spawn Pyodide'de calismaz -> Pro Mod.
- subprocess.run: args listesi (shell=True DEGIL), capture_output, text=True, check=True, timeout
- shell=True GUVENLIK: shell injection, neden args-list tercih edilir, shlex.quote
- Popen: streaming, stdin/stdout/stderr pipe, communicate(), pipe-deadlock tuzagi
- Exit code, returncode, CalledProcessError, stderr yakalama
- os ile process: getpid, fork (Unix), exec, environ devretme
- sys: argv, exit, stdin/stdout/stderr yonlendirme, sys.path, frozen vs script tespiti
- signal: SIGINT/SIGTERM yakalama, graceful shutdown, KeyboardInterrupt yonetimi
- atexit ile temizlik kancalari

### secrets, hashlib, hmac: Kriptografik Temeller  `[advanced/browser]`
_Neden senior:_ Senior, parola/token uretirken random YERINE secrets kullanir (random kriptografik degildir = guvenlik acigi). Parola saklamada hashlib.pbkdf2/scrypt, karsilastirmada constant-time hmac.compare_digest bilir. Bunlar bilinmezse uygulamada gercek guvenlik aciklari acilir.
- random vs secrets: neden random token uretmek GUVENLIK ACIGI; secrets.token_hex/urlsafe/choice
- hashlib: sha256/sha512/blake2; checksum/integrity vs parola hash farki
- Parola hashing: pbkdf2_hmac, scrypt; salt zorunlulugu; neden duz sha256 parola icin YANLIS (bcrypt/argon2 ekosistem)
- hmac: mesaj kimlik dogrulama (MAC), API imza dogrulama
- compare_digest: timing-attack onleyen constant-time karsilastirma, neden == YANLIS
- uuid: uuid4 (rastgele) vs uuid1 (MAC+zaman gizlilik riski), secrets ile ne zaman ureteyim
- Genel kural: kendi kripto'nu yazma; cryptography paketi ne zaman gerekir (ekosistem)

### Concurrency Stdlib: threading, multiprocessing, concurrent.futures, GIL  `[expert/promod]`
_Neden senior:_ Senior, 'I/O-bound mu CPU-bound mu' diye sorup dogru modeli (thread/process/async) secer. GIL'i, race condition'i, Lock/Queue'yu, ve concurrent.futures'in birlesik API'sini bilir. 3.13/3.14 free-threading (GIL'siz build) gelecegi sekillendiriyor. Gercek paralellik Pro Mod (multiprocessing) gerektirir.
- GIL nedir: neden CPU-bound thread paralellesmez, I/O-bound neden iyilesir; 3.13/3.14 free-threading build
- I/O-bound vs CPU-bound karar agaci: threading vs multiprocessing vs asyncio secimi
- threading: Thread, Lock/RLock, race condition, deadlock, Event/Condition/Semaphore, Queue ile koordinasyon
- multiprocessing: Process, Pool, pickle-tabanli IPC, Queue/Pipe, shared memory, fork vs spawn
- concurrent.futures: ThreadPoolExecutor / ProcessPoolExecutor, submit/map, Future, as_completed, exception yayilimi
- thread-safety: GIL'in NE garanti ettigi/etmedigi, atomik olmayan islemler, thread-local
- free-threading (3.13+ no-GIL): per-object locking, tek-thread overhead, hangi senaryoda devreye girer

### asyncio & async/await: Async I/O Concurrency  `[expert/promod]`
_Neden senior:_ Modern web/network kodu (FastAPI, aiohttp, async DB) async'tir. Senior; event loop, coroutine, await, gather vs TaskGroup (3.11+), cancellation, ve EN SIK HATA olan 'event loop'u blocklayan senkron cagri'yi bilir. Gercek async sunucu/network Pro Mod gerektirir.
- Event loop modeli: coroutine, await, neden tek thread'de concurrency, GIL ile iliski
- async def / await, asyncio.run, coroutine vs Task farki
- Eszamanli calistirma: gather, TaskGroup (3.11+, yapilandirilmis concurrency), wait, as_completed
- Cancellation ve timeout: asyncio.timeout (3.11+), CancelledError dogru ele alma, shield
- EN SIK HATA: event loop'u blocklayan senkron/CPU-bound cagri; run_in_executor ile cozum
- async context manager / async iterator (async with, async for), async generator
- Senkron koddan async'e koprü, asyncio.Queue, Lock; ekosistem (aiohttp/httpx/FastAPI) baglantisi
- Yaygin tuzaklar: unutulan await (coroutine never awaited), fire-and-forget task referans kaybi

### Stdlib ile Test ve Hata Ayiklama: unittest, doctest, pdb, logging, warnings  `[advanced/mixed]`
_Neden senior:_ Senior, kod yazmadan once test dusunur. unittest stdlib'dedir (pytest ekosistem), mock/patch ile bagimlilik izolasyonu, pdb ile post-mortem debug, warnings ile deprecation yonetimi senior reflekslerdir. assert'in -O ile kapanmasi gibi tuzaklar bilinmelidir.
- unittest: TestCase, assertEqual/assertRaises/assertLogs, setUp/tearDown, test discovery
- unittest.mock: Mock/MagicMock, patch (decorator/context/where-to-patch kurali), side_effect, return_value, autospec
- doctest: dokumantasyon ornegini test olarak calistirma, ne zaman uygun
- pdb / breakpoint(): adim adim, post-mortem (pdb.pm), pratik debug akisi
- assert dogru kullanimi: -O flag ile kapanmasi, kullanici girdisi dogrulamada assert ANTI-PATTERN
- warnings: DeprecationWarning yayma/filtreleme, kutuphane evrim yonetimi
- traceback modulu: programatik stack inceleme, exception zinciri (raise from)
- pytest'e kopru: neden ekosistem pytest'i tercih ediyor (fixture, parametrize) - stdlib temelinden gecis

### Hata Yonetimi & Robustness: exception hiyerarsisi, context manager, contextlib  `[advanced/browser]`
_Neden senior:_ Senior, exception'i yutmaz (bare except ANTI-PATTERN), dogru granularite'de yakalar, raise from ile zincirler, ve ExceptionGroup (3.11+) ile async/paralel hatalari yonetir. contextlib ile kaynak yonetimi ve try/except/else/finally akisi Effective Python 3rd ed'in 'Robustness' bolumunun ozudur.
- Exception hiyerarsisi: BaseException vs Exception, kendi exception sinifini tasarlama, when to subclass
- try/except/else/finally tam semantik, bare except ve genis except yutma anti-pattern'i
- Exception chaining: raise ... from ..., __cause__/__context__, kayip traceback problemi
- ExceptionGroup ve except* (3.11+): paralel/async toplu hatalar
- Context manager: __enter__/__exit__, kaynak garantisi, exception bastirma (__exit__ True donusu)
- contextlib: contextmanager dekoratoru, suppress, closing, ExitStack (dinamik kaynak yigini), redirect_stdout
- EAFP vs LBYL: Pythonic hata yaklasimi, race-condition acisindan EAFP'nin ustunlugu
- Custom exception tasarimi: anlamli mesaj, ek baglam, public API olarak exception sozlesmesi

### Type Hints & typing: Statik Tip Disiplini  `[advanced/browser]`
_Neden senior:_ Modern senior kod tabani type-hinted'tir ve mypy/pyright ile dogrulanir. Senior; Generic, Protocol (structural typing), TypeVar, Optional/Union (| sozdizimi), TypedDict, Literal ve overload bilir. Type hints sadece dokuman degil, refactoring guvenligi ve API sozlesmesidir.
- Temel: degisken/fonksiyon anotasyonu, Optional, Union, X | Y (3.10+), list[int]/dict[str,int] (3.9+)
- TypeVar ve Generic: kendi generic sinifin, bound ve constraint, variance temeli
- Protocol (structural/duck typing): nominal typing'e alternatif, runtime_checkable
- TypedDict, Literal, Final, Annotated; NewType ile domain tipleri
- Callable, ParamSpec/Concatenate (3.10+) ile dekorator tipleme, overload
- Self (3.11+), assert_never ile exhaustiveness, type alias (type statement 3.12+)
- mypy/pyright: strict mode, gradual typing stratejisi, # type: ignore disiplini, Any kacis kapilari
- Runtime'da tipler: get_type_hints, typing.get_args/get_origin, neden anotasyon != runtime kontrol

### Veri ve Sayisal Stdlib: decimal, fractions, statistics, math, array, struct, memoryview  `[intermediate/browser]`
_Neden senior:_ Senior, float'in finansal hesapta YANLIS oldugunu (0.1+0.2!=0.3) bilip Decimal'e gecer. statistics ile hizli analiz, struct ile binary protokol, memoryview ile sifir-kopya bellek bilinmesi gerekenlerdir. numpy'a gecmeden once stdlib'in nereye yettigini bilmek onemli.
- float ikili-gosterim tuzagi: 0.1+0.2, neden para/finans icin YANLIS; round() yaniltici davranisi
- decimal: Decimal, getcontext (precision/rounding), finansal hesap, neden float yerine
- fractions: tam rasyonel aritmetik, Fraction, kesin oran hesaplari
- statistics: mean/median/mode, stdev/variance, quantiles, fmean/harmonic_mean; ne zaman numpy gereksiz
- math: isclose (float karsilastirma DOGRU yolu), inf/nan, comb/perm, prod, copysign
- array: tek-tip kompakt dizi, list'ten bellek farki, numpy'a kopru
- struct: binary pack/unpack, format string, endianness, network/dosya protokolu parse
- memoryview & bytes/bytearray: sifir-kopya dilimleme, buffer protokolu, performans

### Paketleme, Sanal Ortam ve Bagimlilik Yonetimi (Ekosistem Hijyeni)  `[advanced/promod]`
_Neden senior:_ Senior, 'benim makinemde calisiyordu'yu cozer: venv, pip, pyproject.toml, lock-file, ve uv/poetry ile reproducible ortam kurar. import sistemi (paket/modul/__init__), entry point ve surumleme (SemVer) bilinmesi gerekenlerdir. Gercek venv/kurulum Pro Mod gerektirir.
- venv & sanal ortam: neden, izolasyon, aktivasyon, sys.prefix; pip temel ve pip freeze sorunu
- pyproject.toml: PEP 621 metadata, build-system, bagimlilik tanimi, optional-dependencies
- Reproducibility: requirements.txt vs lock-file (uv.lock/poetry.lock), pinning stratejisi, SemVer
- uv / poetry / pip-tools: modern bagimlilik cozumleyici ekosistem (hizli, deterministik)
- import sistemi: modul vs paket, __init__.py, mutlak vs goreli import, namespace package
- import mekanigi derinlik: sys.modules cache, circular import cozumu, __main__ vs import-time
- Kendi paketini yayinlama: build, wheel/sdist, entry_points (console_scripts), editable install (-e)

### Stdlib Performans & Profilleme: timeit, cProfile, tracemalloc, gc  `[expert/mixed]`
_Neden senior:_ Senior, 'optimize etmeden once olc' der. timeit ile mikro-benchmark, cProfile ile hotspot, tracemalloc ile bellek sizinti avi, gc ile referans dongulerini cozer. Effective Python 3rd ed'in yeni 'Performance' bolumu tam olarak bunu hedefler. Premature optimization vs olcum disiplini.
- timeit: dogru mikro-benchmark, setup, gozlem hatalari, neden tek calistirma yaniltir
- cProfile / pstats: fonksiyon-bazli profil, cumulative vs total time, hotspot tespiti, snakeviz (ekosistem)
- tracemalloc: bellek snapshot, allocation izleme, sizinti avi, top-stats
- gc: referans sayma + dongu toplayici, gc.collect, dongusel referans, weakref ile cozum
- weakref: WeakValueDictionary/WeakKeyDictionary, cache'te bellek sizinti onleme
- sys.getsizeof, __slots__ ile bellek, generator ile bellek-O(1) stratejisi
- Optimizasyon disiplini: once olc-sonra-optimize, dogru veri yapisi > mikro-trick, C-extension ne zaman (ekosistem)

**Senior must-know:** Dogru veri yapisini refleksle secmek: dict.get yerine Counter, list.pop(0) yerine deque, gruplama icin defaultdict(list) — ve bunlarin O(1)/O(n) karakterini bilmek; Lazy evaluation: itertools + generator ile bellek-O(1) pipeline; buyuk veriyi listeye yememek; Trust boundary: disardan gelen veri (API/DB/kullanici) pydantic ile dogrulanir, ic-yapilar dataclass/attrs olur; naive vs aware datetime, UTC-her-yerde prensibi, zoneinfo (pytz ARTIK kullanilmaz), DST tuzaklari; logging: print degil; dictConfig + propagation + QueueHandler; cift-handler ve yinelenen-log anti-pattern'i; Guvenlik refleksleri: secrets (random degil) token icin, hmac.compare_digest constant-time, pickle = RCE riski, subprocess shell=True = injection; Regex'te catastrophic backtracking/ReDoS ve regex'in HTML/JSON'da YANLIS oldugu siniri; GIL ve concurrency karar agaci: I/O-bound -> thread/async, CPU-bound -> multiprocessing; 3.13/3.14 free-threading; asyncio'da event loop'u blocklayan senkron cagri (en sik hata) ve run_in_executor cozumu; gather vs TaskGroup; Exception disiplini: bare except yutma anti-pattern'i, raise from ile zincirleme, ExceptionGroup/except* (3.11+); Type hints + mypy/pyright: Protocol (structural typing), Generic/TypeVar, TypedDict; gradual typing stratejisi; float finansta YANLIS (Decimal), math.isclose ile dogru float karsilastirma; functools.lru_cache instance-method bellek sizintisi ve hashable-arg zorunlulugu; wraps olmadan dekorator metadata bozulmasi; Olcmeden optimize etme: timeit/cProfile/tracemalloc; dogru veri yapisi > mikro-trick; Reproducible ortam: venv + pyproject.toml + lock-file (uv/poetry); import sistemi ve circular import cozumu

**Çoğu kursun atladığı:** Cogu kurs collections'i listeler ama deque'nin O(1) vs list.pop(0) O(n) farkini ve gercek kullanim deseni (sliding window, LRU) gostermez; itertools genelde 'syntax' olarak gecistirilir; lazy pipeline ile bellek-O(1) ETL kurmak ve groubpy'nin siralama-on-kosulu ihmal edilir; lru_cache 'hizlandirir' diye ogretilir ama instance-method bellek sizintisi, hashable-arg zorunlulugu ve stale-data riski atlanir; dataclass ogretilir ama mutable-default tuzagi, slots/frozen/hash etkilesimi ve 'ne zaman attrs/pydantic'e gec' karari yoktur; pydantic kullanilir ama 'trust boundary' mimarisi (her yere pydantic = performans bedeli) anlatilmaz; datetime ogretilir ama naive/aware ayrimi, DST, fold ve pytz->zoneinfo gecisi cogu kursta yoktur; logging cogu kursta basicConfig ile birakilir; dictConfig, propagation/cift-log, structured/JSON, QueueHandler hic gecmez; regex ogretilir ama catastrophic backtracking/ReDoS ve 'regex'i ne zaman BIRAKMALI' (parser) atlanir; pickle ogretilir ama guvenilmeyen veride RCE guvenlik acigi vurgulanmaz; secrets vs random ve hmac.compare_digest (timing attack) cogu 'guvenlik' dersinde bile yoktur; subprocess shell=True ile ornek verilir; shell-injection ve args-list guvenligi atlanir; concurrency'de GIL 'thread ise yaramaz' diye yanlis basitlestirilir; I/O vs CPU-bound karar agaci ve free-threading guncel degildir; asyncio'da en sik hata olan 'event loop blocklama' ve unutulan-await/fire-and-forget tuzaklari gosterilmez; exception chaining (raise from), ExceptionGroup/except* ve contextlib.ExitStack ileri konulari atlanir; type hints 'dokuman' sanilir; Protocol (structural typing), ParamSpec, gradual typing+mypy strict disiplini eksiktir; float'in finansta YANLIS oldugu (Decimal) ve math.isclose ile dogru karsilastirma cogu kursta hic gecmez; profilleme/olcum (timeit/cProfile/tracemalloc) ve weakref ile bellek-sizinti cozumu neredeyse hicbir baslangic kursunda yoktur; import sistemi (sys.modules cache, circular import, namespace package) ve reproducible ortam (lock-file) genelde yuzeysel gecilir

---
## Makine Öğrenmesi + MLOps

**Özet:** Bu domainde bir senior'dan beklenen şey "model.fit() çağırmak" değil; bir ML problemini doğru çerçeveleyip, sızıntısız (leakage-free) bir değerlendirme protokolü kurup, modeli üretime alıp orada izleyebilmektir. Senior ayrımı en çok şurada belli olur: (1) değerlendirme/metrik seçimini iş maliyetine bağlama (precision mı recall mı, hangisi ne zaman), (2) data leakage'ı her aşamada görebilme (split öncesi fit etmemek, time-aware/group split, target encoding'i fold içinde yapmak), (3) baseline kurmadan model kurmamak, (4) modelin üretimde nasıl bozulduğunu (data/concept drift, training-serving skew) anlayıp izleme/yeniden eğitme döngüsü tasarlamak. Algoritmaları bilmek gerekli ama yeterli değil; senior, bias-variance trade-off'ta "hangi yöne çekerim ve işe yaradığını nereden anlarım" sorusunu cevaplayabilen kişidir. 2026 itibarıyla MLOps (deney takip, model registry, monitoring, CI/CD for models) ve LLM/RAG mühendisliği artık çekirdek beklenti; "modeli notebook'ta eğitip bıraktım" senior sayılmaz. Tarayıcı (Pyodide WASM) ortamı klasik ML'in tamamını (scikit-learn n_jobs=1, feature engineering, değerlendirme) öğretmeye yeter; ağır DL eğitimi, dağıtık eğitim, gerçek serving/monitoring stack'i ve büyük veri Pro Mod (yerel) gerektirir.

### ML'e Kavramsal Giriş: Problemi Doğru Çerçevelemek  `[beginner/browser]`
_Neden senior:_ Çoğu ML projesi modelden değil, yanlış problem tanımından/yanlış başarı metriğinden ölür. Senior ilk gün 'bu gerçekten ML problemi mi, hangi metrik iş hedefini temsil eder, baseline ne' diye sorar. Bunu atlayan kişi 6 ay sonra işe yaramayan bir model teslim eder.
- Yapay zeka / makine öğrenmesi / derin öğrenme ilişkisi ve sınırlar
- Ne zaman ML, ne zaman basit kural/heuristik yeterli (ML overkill tuzağı)
- Denetimli / denetimsiz / pekiştirmeli (reinforcement) öğrenme ayrımı ve örnekleri
- Regresyon mu sınıflandırma mı kümeleme mi: problem tipini tanımak
- Başarı metriğini İŞ hedefine bağlamak (yanlış pozitifin/negatifin maliyeti)
- Baseline kurmadan model kurmamak: dummy classifier / mean predictor / kural tabanlı baseline
- ML proje yaşam döngüsü (CRISP-DM benzeri): problem→veri→model→değerlendirme→üretim→izleme
- Veri-merkezli (data-centric) vs model-merkezli yaklaşım; çoğu zaman veri kazandırır

### Veri Ön İşleme ve Sızıntısız (Leakage-Free) Hazırlık  `[intermediate/browser]`
_Neden senior:_ Data leakage senior ile junior'ı ayıran 1 numaralı konu. Test setinin istatistiğini eğitime sızdırmak (scaler/imputer'ı tüm veride fit etmek, target'ı feature'a karıştırmak) %98 doğruluğu üretimde %33'e düşürür. Senior split'i HER ZAMAN her şeyden önce yapar ve neden yaptığını anlatır.
- train/validation/test split mantığı ve ilk yapılması gereken iş olması
- Data leakage türleri: train-test contamination, target leakage, temporal leakage, group leakage
- Time-aware split (zaman serisinde random fold YASAK) ve group-aware split (kullanıcı bazlı sızıntı)
- Eksik veri (missing data) türleri (MCAR/MAR/MNAR) ve imputation stratejileri
- SimpleImputer / KNNImputer / IterativeImputer ve imputation'ı fold içinde yapmak
- Aykırı değer (outlier) tespiti ve ele alış (IQR, z-score, isolation forest tanıtım)
- Scaling: StandardScaler / MinMaxScaler / RobustScaler ne zaman hangisi
- Ölçeklemenin neden zorunlu olduğu (mesafe/gradyan tabanlı modeller) ve ağaçlarda neden gereksiz olduğu
- fit/transform/fit_transform ayrımı: neden test'te sadece transform

### Feature Engineering: Encoding, Scaling, Üretim ve Seçim  `[intermediate/browser]`
_Neden senior:_ Kaggle'da da üretimde de modeli model değil feature kazandırır. Senior, kategorik encoding'in tuzaklarını (one-hot patlaması, target encoding'in leakage'ı, yüksek kardinalite) bilir; gereksiz feature üretip overfit etmek yerine bilgi katan feature üretir ve seçer.
- Kategorik encoding: One-Hot, Ordinal, Label; ne zaman hangisi ve high-cardinality sorunu
- Target/mean encoding ve LEAKAGE riski: neden fold içinde / smoothing ile yapılır
- Sayısal dönüşümler: log/box-cox/yeo-johnson, binning, polynomial features
- Tarih-zaman feature'ları, cyclical encoding (sin/cos), domain-türevli feature'lar
- Feature interaction ve neden ağaç modelleri bunları otomatik yakalar
- Feature selection: filter (korelasyon, mutual information), wrapper (RFE), embedded (L1/ağaç importance)
- Çoklu doğrusal bağlantı (multicollinearity), VIF ve neden bazı modelleri bozar
- imbalanced-learn: SMOTE / ADASYN / undersampling ve neden SADECE eğitim setine, pipeline içinde
- Class weight vs resampling vs threshold tuning: dengesiz veride üç yol ve karşılaştırma

### scikit-learn Pipeline ve ColumnTransformer Mimarisi  `[intermediate/browser]`
_Neden senior:_ Pipeline kullanmamak = leakage'a davetiye + üretime taşınamayan kod. Senior tüm ön işlemeyi Pipeline/ColumnTransformer içine koyar; böylece CV her fold'da preprocessing'i sadece o fold'un train'inde fit eder ve aynı obje doğrudan serving'e gider. Bu 'doğru ML mühendisliğinin' bel kemiğidir.
- Estimator API: fit/predict/transform/score ve tutarlı arayüzün gücü
- Pipeline: ön işleme + model tek nesne, neden leakage'ı yapısal olarak engeller
- ColumnTransformer: sayısal/kategorik kolonlara farklı dönüşüm; remainder kullanımı
- make_pipeline / make_column_transformer ve isimlendirme
- Custom transformer yazma (FunctionTransformer ve BaseEstimator+TransformerMixin)
- set_output(transform='pandas') ile kolon adlarını korumak
- Pipeline'ı joblib ile kaydetme/yükleme ve versiyon/uyumluluk tuzakları
- Pipeline'ın CV ve GridSearchCV ile birleşimi (parametreye step__param ile erişim)

### Denetimli Öğrenme: Regresyon ve Sınıflandırma Algoritmaları  `[intermediate/browser]`
_Neden senior:_ Senior algoritmayı kara kutu olarak değil, varsayımları/güçlü-zayıf yanları/hiperparametrelerinin etkisiyle bilir. 'Neden lineer model burada underfit eder, neden ağaç overfit eder, hangi veride hangisi' sorusunu cevaplayamayan kişi model seçimini şansa bırakır.
- Lineer regresyon: en küçük kareler, varsayımlar, yorumlanabilir katsayılar
- Lojistik regresyon: log-odds, karar sınırı, neden hâlâ güçlü bir baseline
- Düzenlileştirme (regularization): Ridge (L2), Lasso (L1), ElasticNet ve katsayıya etkisi
- k-NN: tembel öğrenme, mesafe metriği, ölçeklemeye duyarlılık, boyut laneti
- Karar ağaçları: bilgi kazancı/gini, derinlik, neden tek başına overfit eder
- Bagging ve Random Forest: varyans azaltma, OOB skoru, feature importance
- Boosting: AdaBoost, Gradient Boosting, ve neden bias azaltır
- XGBoost / LightGBM / CatBoost: tablosal veride neden hâlâ kazanan, temel hiperparametreler
- SVM: margin, kernel trick, RBF vs lineer, ne zaman pratik ne zaman değil
- Naive Bayes: bağımsızlık varsayımı, metin/spam için neden güçlü
- Model yorumlanabilirliği: katsayılar, permutation importance, SHAP tanıtım

### Model Değerlendirme, Metrikler ve İş Maliyetine Bağlama  `[advanced/browser]`
_Neden senior:_ Mülakatlarda en büyük senior/junior farkı burada çıkıyor: 'precision ne zaman recall'dan önemli', 'accuracy neden dengesiz veride yalan söyler', 'ROC-AUC mı PR-AUC mı'. Senior metriği iş maliyetine bağlar ve confusion matrix'i parayla okur. Bu modül atlanırsa tüm ML çabası yanlış hedefe nişan alır.
- Sınıflandırma metrikleri: confusion matrix, precision, recall, F1, F-beta
- Accuracy paradoksu: dengesiz veride neden yanıltıcı
- ROC-AUC vs PR-AUC: dengesiz veride neden PR-AUC tercih edilir
- Olasılık eşiği (threshold) ayarı: 0.5 neden sihirli değil, iş kuralına göre seçim
- Olasılık kalibrasyonu: Platt scaling, isotonic, reliability diagram, neden gerekli
- Regresyon metrikleri: MAE, MSE, RMSE, R², MAPE ve hangisi ne zaman yanıltır
- Metriği iş maliyetine çevirmek: maliyet matrisi, beklenen değer, kazanç eğrisi
- Sınıf bazında ve makro/mikro/ağırlıklı ortalamalar
- Hata analizi: nerede yanılıyor, slice/segment bazlı performans (fairness sinyali)

### Cross-Validation, Hiperparametre Optimizasyonu ve Model Seçimi  `[advanced/browser]`
_Neden senior:_ Tek bir train-test split'e güvenip 'modelim %92' demek junior işidir. Senior CV stratejisini veriye göre seçer (stratified, group, time-series), nested CV ile hiperparametre seçiminin iyimser yanlılığını engeller ve overfitting'in validation'a sızmasını fark eder.
- Neden tek split yetersiz: varyans ve şans faktörü
- K-Fold, Stratified K-Fold, ve sınıf dengesini koruma
- GroupKFold ve TimeSeriesSplit: sızıntıyı engelleyen doğru CV
- cross_val_score vs cross_validate (çoklu metrik, train skoru, fit time)
- GridSearchCV / RandomizedSearchCV ve arama uzayı tasarımı
- Bayesian/akıllı arama (Optuna tanıtım) ve neden grid'den verimli
- Nested cross-validation: hiperparametre seçiminin iyimser yanlılığını kaldırma
- Validation set'e overfit (sızıntı): tek bir test setini defalarca kullanma tuzağı
- Learning curve ve validation curve ile underfit/overfit teşhisi

### Bias-Variance, Overfitting ve Regularization Derinliği  `[advanced/browser]`
_Neden senior:_ Senior, bias-variance trade-off'u ezbere değil pratik teşhis aracı olarak kullanır: 'modelim overfit, hangi yöne çekerim (daha çok veri / regularization / daha basit model / daha fazla feature) ve işe yaradığını nasıl anlarım'. Bu, model iyileştirmenin pusulasıdır.
- Bias-variance ayrışımı: sezgi ve görsel
- Overfitting vs underfitting: belirtiler ve learning curve okuması
- Regularization: L1/L2'nin geometrik sezgisi, neden L1 sparse yapar
- Erken durdurma (early stopping) ve ağaç modellerinde budama/derinlik kontrolü
- Veri artırma (augmentation) ve daha fazla veri ne zaman çözüm
- Model karmaşıklığı kontrolü: feature sayısı, kapasite, dropout (tanıtım)
- Çift iniş (double descent) olgusu — modern modellerde klasik eğrinin kırılması (kavramsal)
- Tekrarlanabilirlik: random_state, seed, deterministik sonuçların önemi

### Denetimsiz Öğrenme: Kümeleme ve Boyut İndirgeme  `[intermediate/browser]`
_Neden senior:_ Etiketli veri pahalı; senior denetimsiz yöntemleri segmentasyon, anomali tespiti ve görselleştirme için kullanır. Kümeleme sonuçlarını nasıl değerlendireceğini (etiket yokken!) ve k seçimini bilmek, bu alanda olgunluk işaretidir.
- K-Means: amaç fonksiyonu, k seçimi (elbow, silhouette), başlangıç hassasiyeti, k-means++
- Hiyerarşik kümeleme ve dendrogram yorumu
- DBSCAN: yoğunluk tabanlı, gürültü/anomali, küresel olmayan kümeler
- Gaussian Mixture Models ve yumuşak kümeleme (tanıtım)
- Kümeleme değerlendirme: silhouette, Davies-Bouldin, etiket yokken doğrulama
- PCA: varyans, açıklanan varyans oranı, görselleştirme ve gürültü azaltma
- t-SNE / UMAP: yüksek boyutu görselleştirme ve yorumlama tuzakları
- Anomali/outlier tespiti: Isolation Forest, One-Class SVM (tanıtım)
- Association rule mining tanıtım (market basket, Apriori sezgisi)

### Derin Öğrenmeye Giriş ve PyTorch Temelleri  `[advanced/promod]`
_Neden senior:_ Tablosal veride ağaçlar kazansa da görüntü/metin/ses için derin öğrenme zorunlu. Senior bir sinir ağını kara kutu çalıştırmaz: tensor, autograd, training loop, optimizer ve loss'un ne yaptığını bilir; gradyan akışını ve eğitimin neden patladığını teşhis edebilir. Gerçek eğitim GPU/ağır kütüphane gerektirir → Pro Mod.
- Yapay sinir ağı sezgisi: perceptron, katmanlar, aktivasyon fonksiyonları
- İleri besleme (forward) ve geri yayılım (backprop) sezgisi
- PyTorch tensor'ları, autograd ve hesap grafiği (computational graph)
- Eğitim döngüsü iskeleti: forward → loss → backward → optimizer.step → zero_grad
- Loss fonksiyonları (MSE, CrossEntropy) ve optimizerlar (SGD, Adam) sezgisi
- Dataset ve DataLoader: batch, shuffle, kendi veri setini sarmak
- GPU'ya taşıma (.to(device)), CPU/GPU farkı, neden tarayıcıda eğitemeyiz
- Overfitting kontrolü: dropout, batch norm, weight decay, early stopping
- Öğrenme oranı (learning rate) ve neden en kritik hiperparametre
- Keras/TensorFlow'a hızlı bakış ve PyTorch ile karşılaştırma (neden PyTorch önceliği)

### Bilgisayarlı Görü (Computer Vision) Tanıtımı  `[advanced/promod]`
_Neden senior:_ CV'de sıfırdan eğitmek yerine transfer learning kullanmak senior refleksidir. CNN'in neden görüntüde işe yaradığını (yerel desen, parametre paylaşımı) ve pretrained modeli fine-tune etmeyi bilmek, az veriyle üretim modeli çıkarmanın anahtarıdır.
- Görüntü verisi temsili: piksel, kanal, tensor şekilleri
- Konvolüsyon (CNN) sezgisi: filtre, feature map, pooling, parametre paylaşımı
- Klasik mimariler tanıtım: ResNet, EfficientNet sezgisi
- Transfer learning ve fine-tuning: feature extraction vs full fine-tune
- Görüntü augmentation (flip, crop, color jitter) ve neden gerekli
- Görevler: sınıflandırma, nesne tespiti (YOLO sezgisi), segmentasyon (kavramsal)
- Vision Transformer (ViT) ve CLIP'in çok-kipli (multimodal) sezgisi (kavramsal)
- Üretim için ölçek/normalizasyon tutarlılığı ve training-serving uyumu

### Doğal Dil İşleme (NLP) ve Transformer Sezgisi  `[advanced/mixed]`
_Neden senior:_ Metin işleme klasik (TF-IDF, n-gram) tarafıyla tarayıcıda öğretilebilir; modern transformer/embedding tarafı LLM çağının temeli. Senior, klasik baseline kurmadan transformer'a koşmaz ama embedding ve attention sezgisini bilmeden de RAG/LLM yapamaz.
- Metin ön işleme: tokenization, lemmatization, stopword, n-gram (browser)
- Bag-of-Words ve TF-IDF ile klasik metin sınıflandırma (browser, scikit-learn)
- Word embedding sezgisi: Word2Vec/GloVe, anlamsal yakınlık (kavramsal)
- Dizi modelleri sezgisi: RNN/LSTM neden vardı, neden aşıldı
- Attention ve Transformer mimarisi sezgisi (self-attention nedir)
- Pretrained dil modelleri: BERT (encoder) vs GPT (decoder) farkı
- Hugging Face ekosistemi tanıtım: tokenizer, pipeline, model hub (promod)
- Metin embedding'leri ve anlamsal arama (semantic search) temeli
- NLP görevleri: sınıflandırma, NER, özetleme, soru-cevap (kavramsal harita)

### LLM ve RAG Mühendisliğine Giriş  `[advanced/mixed]`
_Neden senior:_ 2026 itibarıyla ML ilanlarında en çok aranan iki yetkinlik LLM ve RAG. Senior, LLM'i 'sihir' değil, bağlam penceresi/token/maliyet/halüsinasyon kısıtları olan bir bileşen olarak görür; RAG'de gerçek darboğazın retrieval olduğunu ve reranking'in en yüksek getirili iyileştirme olduğunu bilir.
- LLM temelleri: token, bağlam penceresi (context window), sıcaklık (temperature), maliyet
- Prompt engineering temelleri: sistem promptu, few-shot, çıktı yapılandırma
- Halüsinasyon nedir, neden olur, nasıl azaltılır
- Embedding ve vektör veritabanı: anlamsal arama, cosine similarity
- RAG mimarisi: indexleme → retrieval → augmentation → generation
- Chunking stratejileri: sabit/overlap/semantic ve neden RAG burada sessizce çöker
- Hibrit arama (dense + sparse/BM25) ve reranking: en yüksek ROI'li iyileştirme
- RAG değerlendirme: faithfulness, context precision/recall, LLM-as-judge
- Fine-tuning vs RAG vs prompt: ne zaman hangisi (maliyet/güncellik/kontrol)
- Ajan (agent) ve tool-use sezgisi; üretim LLM uygulamasının riskleri (kavramsal)

### Model Deployment ve Serving  `[advanced/promod]`
_Neden senior:_ Notebook'ta kalan model değer üretmez. Senior modeli REST API arkasında servis eder, training-serving skew'i (eğitimle servisteki feature dönüşümü farkı) engeller ve batch vs online inference kararını gecikme/maliyetle verir. Bu, 'model.fit()' bilen ile ML mühendisini ayırır.
- Modeli serileştirme: joblib/pickle tuzakları, ONNX ve sürüm uyumluluğu
- REST API ile serving: FastAPI ile predict endpoint'i (promod)
- Pydantic ile girdi doğrulama ve şema güvencesi
- Training-serving skew: aynı preprocessing pipeline'ını servise taşımak
- Batch inference vs online/real-time inference: gecikme, maliyet, ölçek kararı
- Modeli Docker'a paketleme ve neden 'benim makinemde çalışıyordu' biter (promod)
- Yük ve gecikme: model boyutu, quantization/distillation sezgisi, ölçekleme
- A/B testi ve shadow/canary deployment ile güvenli model çıkışı
- Bulut serving seçenekleri tanıtım (SageMaker/Vertex/serverless) — kavramsal

### MLOps: Deney Takibi, Model Registry ve Yeniden Üretilebilirlik  `[expert/promod]`
_Neden senior:_ Senior 'hangi veri + hangi kod + hangi parametre bu modeli üretti' sorusunu her zaman cevaplayabilmelidir. Deney takibi, model registry ve veri versiyonlama olmadan ekip ölçeğinde ML yönetilemez; reproducibility üretim ML'in olmazsa olmazıdır.
- Deney takibi: MLflow/Weights & Biases ile parametre, metrik, artefakt loglama
- Run karşılaştırma ve en iyi modeli seçme; deney disiplini
- Model registry: model versiyonlama, stage (staging/production), lineage/metadata
- Veri versiyonlama: DVC ile veri+kod birlikte versiyonlama
- Reproducibility: ortam (conda/pip), seed, deterministik pipeline, hash'ler
- Feature store mantığı: training/serving'de aynı feature, offline/online tutarlılık
- ML pipeline orkestrasyonu: Airflow/Prefect ile eğitim pipeline'ı (kavramsal)
- Model kartı (model card) ve dokümantasyon: sınırlar, etik, kullanım amacı
- ML için CI/CD: model testleri, otomatik eğitim/deploy (CI/CD for models)

### Üretim İzleme (Monitoring), Drift ve Yeniden Eğitim  `[expert/promod]`
_Neden senior:_ Model deploy edildiği an bozulmaya başlar. Senior data drift / concept drift'i izler, performans düşüşünü canlı yakalar ve yeniden eğitim (retraining) döngüsünü otomatikleştirir. İzleme olmadan 'sessizce kötüleşen model' en pahalı üretim hatasıdır.
- Neden modeller bozulur: data drift, concept drift, training-serving skew
- Girdi/çıktı dağılımı izleme: feature drift tespiti (PSI, KS testi, Evidently tanıtım)
- Performans izleme: gecikmeli ground-truth, proxy metrikler, alarm kurma
- Veri kalitesi ve şema doğrulama (great_expectations sezgisi)
- Operasyonel izleme: latency, throughput, hata oranı (Prometheus/Grafana sezgisi)
- Yeniden eğitim tetikleyicileri: zaman bazlı vs performans/drift bazlı
- Otomatik retraining pipeline'ı ve geri alma (rollback) stratejisi
- Geri besleme döngüsü (feedback loop) ve etiket toplama, gizli leakage riski
- Maliyet/güvenilirlik izleme ve LLM için ek gözlemlenebilirlik (token/cost/quality)

### Büyük Veri, Veri Madenciliği ve Ölçekli ML  `[expert/promod]`
_Neden senior:_ Veri tek makineye sığmadığında pandas çöker. Senior, ne zaman dağıtık işlemeye (Spark) veya out-of-core/lazy araçlara (Dask/Polars) geçeceğini bilir ve ML pipeline'ını veri hacmine göre tasarlar. Bu, gerçek üretim veri ölçeğinde çalışmanın ön koşuludur.
- Tek makine sınırları: bellek, out-of-core, neden örnekleme (sampling) bir araç
- Polars / Dask ile ölçekli/lazy veri işleme (pandas alternatifleri)
- Apache Spark ve dağıtık işleme sezgisi; Spark MLlib tanıtım
- Veri madenciliği: pattern/association mining, sıklık tabanlı analiz
- Feature pipeline'larını ölçekleme ve veri tekrarlanabilirliği
- Streaming/gerçek zamanlı veri işleme sezgisi (Kafka kavramsal)
- Veri ambarı / lakehouse ve ML için veri katmanı (kavramsal)
- Maliyet/performans dengesi: ne zaman dağıtık gerçekten gerekli

**Senior must-know:** Data leakage'ı her aşamada görmek: split öncesi fit etmemek, time-aware/group-aware split, target encoding'i fold içinde yapmak — leakage düzeltince %98 doğruluk %33'e düşebilir; Baseline kurmadan model kurmamak (dummy classifier / mean predictor / kural tabanlı) ve modeli her zaman baseline ile kıyaslamak; Metrik seçimini İŞ maliyetine bağlamak: precision mı recall mı, accuracy'nin dengesiz veride neden yalan söylediği, ROC-AUC vs PR-AUC; Tüm preprocessing'i Pipeline/ColumnTransformer içine koymak — hem leakage'ı yapısal engeller hem serving'e taşınır; CV stratejisini veriye göre seçmek (stratified/group/time-series) ve nested CV ile hiperparametre seçiminin iyimser yanlılığını engellemek; Bias-variance'ı teşhis aracı gibi kullanmak: 'overfit, hangi yöne çekerim ve işe yaradığını nereden anlarım'; Olasılık eşiği (threshold) ayarı ve kalibrasyon — 0.5 sihirli değil, iş kuralına göre seçilir; Training-serving skew'i engellemek: eğitimdeki feature dönüşümünün servis ile bire bir aynı olması; Deney takibi + model registry + veri versiyonlama: 'hangi veri+kod+parametre bu modeli üretti' her zaman cevaplanabilmeli (reproducibility); Modeller deploy edildikten sonra bozulur: data/concept drift izleme ve yeniden eğitim döngüsü kurmak; Tablosal veride çoğu zaman gradient boosting (XGBoost/LightGBM) deep learning'i yener — modayı değil veriyi takip etmek; 2026 çekirdek beklenti: LLM/RAG mühendisliği (retrieval darboğazı, reranking, RAG değerlendirme) ve modeli Docker/API ile üretime almak

**Çoğu kursun atladığı:** Data leakage'ın ince türleri: scaler/imputer'ı tüm veride fit etmek, temporal leakage (zaman serisinde random fold), group leakage (aynı kullanıcının train+test'te olması) — kurslar 'train_test_split yap' deyip geçer; Baseline kurma disiplini: çoğu kurs doğrudan modele atlar, dummy/baseline ile kıyaslamayı öğretmez; Metriği iş maliyetine çevirmek: confusion matrix'i parayla okumak, maliyet matrisi, beklenen değer — neredeyse hiçbir kurs anlatmaz; Olasılık kalibrasyonu (Platt/isotonic, reliability diagram): modeller 'olasılık' verir ama çoğu kalibre değildir, kurslar atlar; Nested cross-validation ve validation set'e overfit (aynı test setini defalarca kullanma) — hiperparametre seçiminin iyimser yanlılığı; Threshold tuning: kurslar predict() (0.5) kullanır, predict_proba + iş kuralına göre eşik seçmeyi öğretmez; Dengesiz veride SMOTE'u pipeline içinde ve SADECE train fold'una uygulamak; kurslar tüm veriye SMOTE atıp leakage yaratır; Training-serving skew ve modelin notebook dışı hayatı: deployment, serialization tuzakları, ONNX — klasik ML kursları üretimi hiç görmez; Reproducibility: seed/ortam/veri versiyonu olmadan 'aynı sonucu' alamamak; deney takibi (MLflow) kültürü kurslarda yok; Üretim izleme ve drift: model deploy sonrası sessizce bozulur, monitoring/retraining döngüsü çoğu müfredatta hiç yok; Slice/segment bazlı hata analizi ve fairness sinyalleri: genel skor iyi ama bir alt grupta felaket olabilir; Veri tek makineye sığmadığında ne yapılacağı (Polars/Dask/Spark) ve ne zaman dağıtık gerçekten gerektiği; LLM/RAG'de gerçek darboğazın retrieval olması, reranking'in en yüksek ROI'li iyileştirme olması ve RAG'i nasıl DEĞERLENDİRECEĞİN (faithfulness/context precision) — yüzeysel kurslar sadece 'embed et + ara' der; Tablosal veride deep learning'e koşmak yerine gradient boosting'in çoğu zaman kazandığını bilmemek (model seçimini modaya bağlamak)

---
## Python Dilinin Derin Ustalığı — Dil-İçi Konular (Data Model, Scope, Bellek, Iterators/Generators, Context Managers, Decorators, Descriptors, Metaclasses, Modern Typing, Pattern Matching, Python 3.12-3.14)

**Özet:** Bir senior Python geliştiricisinden beklenen şey, kütüphane ezberi değil; dilin NASIL çalıştığını içselleştirmesidir. Senior, herhangi bir nesnenin neden `==` veya `is` ile karşılaştırıldığında farklı sonuç verdiğini, bir `for` döngüsünün arka planda hangi dunder protokollerini çağırdığını, bir closure'ın değişkeni neden "geç bağladığını" (late binding), referans sayımının (reference counting) ne zaman yetmeyip cyclic GC'nin devreye girdiğini, bir generator'ın belleği nasıl tasarruf ettiğini, descriptor'ların `property`/`@classmethod`/metotların temelini nasıl oluşturduğunu ve metaclass'ların class yaratımını nasıl ele geçirdiğini açıklayabilmelidir. Modern senior ayrıca tipleme sistemini (Protocol, Generic/PEP 695, ParamSpec, overload, TypedDict) bir tasarım aracı olarak kullanır ve Python 3.12-3.14'ün getirdiği (deferred annotations, t-strings, free-threading, sub-interpreters) paradigma değişimlerini takip eder. Bu domain Fluent Python ve Effective Python seviyesinde "dilin grameri değil, anlambilimi (semantics)" odaklıdır. Çoğu kurs bu katmanı tamamen atlar ve doğrudan framework'lere geçer; senior'ı junior'dan ayıran tam olarak bu derinliktir. Uygulama tarayıcıda (Pyodide) çalıştığı için bu domain'in NEREDEYSE TAMAMI browser modunda öğretilebilir — saf CPython davranışı için harici kuruluma gerek yoktur (yalnızca free-threading/sub-interpreter/JIT gibi 3.13+ build-spesifik konular Pro Mod gerektirir).

### Python Veri Modeli I — Special Methods (Dunder Protokolleri) Temeli  `[intermediate/browser]`
_Neden senior:_ Senior, Python'ın 'tutarlı arayüz' felsefesini bilir: len(), [], +, ==, for, in, with, str()/repr() — hepsi arka planda dunder (double underscore) metotlarına çağrı yapar. Bu mekanizmayı bilmeden ne idiyomatik kod yazılabilir ne de NumPy/pandas/SQLAlchemy gibi kütüphanelerin sihrini anlayabilir. Bu, dilin kalbidir.
- Veri modeli felsefesi: neden len(x) ve x.__len__() (neden len bir metot değil)
- __repr__ vs __str__ vs __format__: hata ayıklanabilir vs okunabilir gösterim, !r
- __init__ vs __new__: nesne yaratımının iki aşaması, __new__ ne zaman gerekli
- __eq__ ve __hash__ sözleşmesi: birini ezersen diğeri ne olur, hashability kuralları
- Boolean değer protokolü: __bool__ ve __len__ fallback'i, truthiness
- Numerik tip emülasyonu: __add__, __radd__, __iadd__, __mul__ ve NotImplemented dönüşü
- Karşılaştırma operatörleri: __lt__/__le__/... ve functools.total_ordering
- Pythonic Card Deck örneği (Fluent Python): __getitem__ ile iterable + indexable yapı
- Special methods haritası: collection API, çağrılma sıklığı, doğrudan çağırmama kuralı

### İsim Çözümleme ve Scope — LEGB, Closures, nonlocal, global  `[intermediate/browser]`
_Neden senior:_ 'UnboundLocalError', 'late binding closure', 'mutable default argument' — bunlar her senior'ın açıklayabilmesi gereken klasik tuzaklardır. İsmin nasıl çözüldüğünü (LEGB) bilmeyen, decorator ve generator'ları da gerçekten anlayamaz çünkü bunlar closure üstüne kuruludur.
- LEGB kuralı: Local, Enclosing, Global, Built-in arama sırası
- Compile-time scope belirleme: bir değişken neden assignment yüzünden 'local' sayılır
- UnboundLocalError'un anatomisi ve neden olur
- Closure nedir: __closure__ ve cell objeleri, serbest değişkenler (free variables)
- nonlocal ve global ifadeleri: ne zaman ve neden
- Late binding tuzağı: döngüde lambda/closure ile değişken yakalama, default-arg çözümü
- Mutable default argument tuzağı: def f(x=[]) neden tehlikeli, çözümü
- globals(), locals(), vars() ve namespace introspection

### Kimlik, Mutability, Kopya — is vs ==, Aliasing, Deep/Shallow Copy  `[intermediate/browser]`
_Neden senior:_ Referans semantiğini yanlış anlamak production'da en sinsi bug'ları doğurur: paylaşılan mutable state, beklenmeyen aliasing, kopyaladım sanırken referans paylaşma. Senior, 'değişkenler kutu değil etikettir' modelini içselleştirmiştir.
- Değişkenler kutu değil etiket: binding semantiği, nesne vs isim
- id(), is ve == farkı: kimlik vs eşitlik, ne zaman hangisi
- Küçük int ve string interning: 'a is b' neden bazen True bazen False (CPython detayı)
- Aliasing: aynı nesneye birden çok isim, fonksiyon parametreleri referanstır
- Mutable vs immutable: tuple'ın 'göreli' değişmezliği (içindeki mutable eleman)
- Shallow copy vs deep copy: copy.copy / copy.deepcopy, __copy__/__deepcopy__
- Mutable argümanları fonksiyona geçirmenin yan etkileri ve savunmacı kopyalama
- is None / is not None idiyomu ve neden == None değil

### Bellek Modeli, Referans Sayımı ve Garbage Collection İçsel Yapısı  `[advanced/mixed]`
_Neden senior:_ Bellek sızıntısı (memory leak), referans döngüleri, __del__ tuzakları, weakref kullanımı — bunlar senior'ın profil çıkarıp çözmesi gereken performans/bellek konularıdır. CPython'un iki katmanlı (refcount + generational GC) modelini bilmek, neden bazı nesnelerin hemen, bazılarının geç temizlendiğini açıklar.
- Reference counting: sys.getrefcount, ne zaman artar/azalır, anlık temizlik
- Referans döngüleri (reference cycles): neden refcount yetmez
- Generational GC: 3 generation, threshold'lar, gc modülü, gc.collect()
- __del__ finalizer tuzakları ve döngülerle etkileşimi
- weakref: weak referanslar, WeakValueDictionary, cache senaryoları
- __slots__ ile bellek tasarrufu: __dict__ kaldırma, ne zaman kullanılır/kullanılmaz
- Object interning ve small-int cache: CPython implementasyon detayları
- Bellek profilleme yaklaşımı: tracemalloc, sys.getsizeof'un sınırları
- (Pro Mod) Python 3.13+ free-threading'in refcount'a etkisi: biased reference counting

### Iterators ve Iterables — Iteration Protokolü Derinlemesine  `[intermediate/browser]`
_Neden senior:_ for döngüsü, comprehension, unpacking, in operatörü — hepsi iteration protokolü üstünde çalışır. Senior, lazy (tembel) iteration ile bellek-verimli pipeline'lar kurar ve iterator tükenmesi (exhaustion) gibi tuzakları bilir.
- Iterable vs Iterator ayrımı: __iter__ vs __iter__+__next__
- iter() ve next() fonksiyonları, StopIteration mekaniği
- for döngüsünün gerçekte yaptığı: protokolün adım adım açılımı
- iter(callable, sentinel) iki argümanlı form
- Iterator tükenmesi: neden tek seferlik, yeniden iterasyon için yeni iterator
- __getitem__ ile eski-tarz iterability (Sequence protokolü)
- itertools derinlemesine: chain, islice, groupby, tee, count, cycle, product
- Sonsuz iterator'lar ve lazy pipeline tasarımı

### Generators ve yield — Lazy Evaluation, yield from, Coroutine Temeli  `[advanced/browser]`
_Neden senior:_ Generator'lar Python'ın belleği streaming ile yönetmesinin temel aracıdır ve async/await'in atasıdır. Senior, büyük veri işlerken generator pipeline kurar, yield from ile delegasyon yapar ve generator'ın iki yönlü (send) doğasını bilir.
- Generator function vs generator expression: yield anahtar kelimesi
- Generator'ın durdurulup devam etmesi (suspension/resumption), durum saklama
- Lazy evaluation: belleği O(1) tutan veri pipeline'ları
- send(), throw(), close(): generator'a değer/exception gönderme
- yield from: alt-generator'a delegasyon ve return değeri yakalama
- Klasik coroutine'ler (PEP 342): running average örneği
- Generator'lar ile context manager yazımı (önizleme)
- Generator tabanlı state machine ve veri dönüştürme zincirleri

### Context Managers — with, contextlib, Kaynak Yönetimi  `[intermediate/browser]`
_Neden senior:_ Kaynak sızıntısını (dosya, lock, bağlantı, transaction) önlemenin Pythonic yolu context manager'dır. Senior, hem __enter__/__exit__ ile class-tabanlı hem @contextmanager ile generator-tabanlı yazabilir ve exception'ların __exit__ içinde nasıl ele alındığını bilir.
- with bloğunun semantiği: __enter__ ve __exit__ protokolü
- __exit__ imzası: exc_type/exc_val/exc_tb ve exception bastırma (return True)
- @contextlib.contextmanager: generator ile context manager yazımı, try/finally
- contextlib araçları: suppress, closing, redirect_stdout, nullcontext, ExitStack
- ExitStack ile dinamik/çoklu context yönetimi
- Reentrant ve reusable context manager tasarımı
- Async context manager önizleme: __aenter__/__aexit__
- Gerçek senaryolar: transaction, geçici dizin, zaman ölçer, lock

### Decorators — Closure'dan Parametreli ve Class Decorator'lara  `[advanced/browser]`
_Neden senior:_ Decorator, cross-cutting concern'leri (loglama, cache, retry, auth, timing) ayırmanın temel aracıdır ve Flask/FastAPI/pytest'in API'lerinin temelidir. Senior, functools.wraps ile metadata korur, parametreli decorator'ın üç katmanlı yapısını ve class-tabanlı alternatifleri bilir.
- Decorator nedir: fonksiyonu saran fonksiyon, @ sözdiziminin açılımı
- Decorator çalışma zamanı: import-time vs call-time
- functools.wraps: __name__/__doc__/__wrapped__ koruma, neden şart
- Parametreli decorator: üç seviyeli closure (decorator factory)
- Stacked (yığılmış) decorator'lar ve uygulanma sırası
- Class-based decorator: __call__ ile durum tutan decorator
- Stdlib decorator'lar: lru_cache/cache, cached_property, singledispatch, total_ordering
- Registration decorator pattern ve plugin sistemleri
- Class decorator (fonksiyon değil class'ı saran): @dataclass'ın mantığı

### Properties ve Descriptors — Öznitelik Erişiminin Kontrolü  `[advanced/browser]`
_Neden senior:_ Descriptor protokolü Python'ın 'gizli süper gücüdür': property, classmethod, staticmethod, metotlar ve ORM alanları (Django/SQLAlchemy fields) hepsi descriptor'dır. Senior, validation/computed attribute/lazy loading için descriptor yazar ve __get__/__set__/__set_name__ mekaniğini bilir.
- property: getter/setter/deleter, validation ve computed attribute
- property'nin sınırı ve neden descriptor'a ihtiyaç var (tekrar kullanım)
- Descriptor protokolü: __get__, __set__, __delete__, __set_name__
- Data descriptor vs non-data descriptor: öznitelik arama önceliği (MRO ile etkileşim)
- __set_name__ (PEP 487) ile otomatik storage isimlendirme
- Metotlar descriptor olarak: bound vs unbound, neden self otomatik gelir
- classmethod ve staticmethod descriptor olarak nasıl çalışır
- Pratik descriptor'lar: tip/aralık validasyonu, lazy property, unit conversion
- __getattr__ vs __getattribute__ vs __getattr__ ile dinamik öznitelik

### Abstract Base Classes, Protocols ve Duck Typing — Arayüz Tasarımı  `[advanced/browser]`
_Neden senior:_ Senior, 'nasıl arayüz tanımlanır' sorusunu üç açıdan bilir: duck typing (davranışsal), ABC ile goose typing (nominal/runtime), ve Protocol ile structural typing (statik). collections.abc hiyerarşisini bilmek, kendi koleksiyon tiplerini doğru ABC'lerden türetmeyi sağlar.
- Duck typing felsefesi: 'walks like a duck' ve EAFP
- collections.abc hiyerarşisi: Iterable, Container, Sized, Sequence, Mapping, Set
- ABC yazımı: abc.ABC, @abstractmethod, soyut metot zorlama
- Virtual subclass: register() ve __subclasshook__
- Goose typing: isinstance ile ABC kontrolü
- Structural typing: typing.Protocol, @runtime_checkable
- Protocol vs ABC: ne zaman hangisi (statik vs nominal)
- numbers ABC hiyerarşisi ve neden pratikte sorunlu
- Kendi Sequence/Mapping tipini doğru ABC'den türetme (Mixin metotlar bedava)

### Inheritance Mekaniği — MRO, super(), Mixin, Composition  `[advanced/browser]`
_Neden senior:_ Çoklu kalıtım (multiple inheritance) ve super() yanlış anlaşıldığında 'diamond problem' ve kırık metot zincirleri doğurur. Senior, C3 linearization (MRO) algoritmasını, super()'in cooperative doğasını ve 'composition over inheritance' ilkesini bilir.
- Method Resolution Order (MRO): C3 linearization, __mro__ okuma
- super() gerçekte ne yapar: bir sonraki MRO sınıfı (parent değil!)
- Cooperative multiple inheritance: super() ile zincirleme __init__
- Diamond problem ve C3'ün çözümü
- Mixin sınıfları: davranış ekleme, doğru mixin tasarımı
- Built-in tipleri subclass etme tuzakları (dict/list subclass sorunları)
- UserDict/UserList/UserString neden var
- Composition over inheritance: delegasyon ile esnek tasarım
- __init_subclass__ (PEP 487): subclass yaratımına kanca

### Modern Typing I — Type Hints, Generics, PEP 695 Sözdizimi  `[advanced/browser]`
_Neden senior:_ 2026'da tipleme artık opsiyonel değil; senior kod tabanı mypy/pyright ile statik kontrol edilir. Senior, gradual typing'i bir tasarım ve dokümantasyon aracı olarak kullanır ve PEP 695'in yeni jenerik sözdizimini (def f[T]()) bilir.
- Gradual typing felsefesi: Any, kademeli benimseme, mypy strictness seviyeleri
- Temel anotasyonlar: builtin generics (list[int], dict[str, X]), Optional, Union, X | Y
- TypeVar ve generic fonksiyon/sınıf (klasik sözdizimi)
- PEP 695 yeni sözdizimi: def func[T](), class Stack[T], type alias
- PEP 696: TypeVar default değerleri
- Variance: invariant, covariant, contravariant — ne zaman hangisi
- Bound ve constrained TypeVar
- Callable, Concatenate ve ParamSpec (PEP 612): decorator tiplemesi
- Self tipi (PEP 673) ve fluent/builder API tiplemesi

### Modern Typing II — Overload, Literal, TypedDict, Narrowing, Runtime  `[expert/browser]`
_Neden senior:_ İleri tipleme, bir API'nin sözleşmesini kodda taşır: overload ile çoklu imza, Literal ile değer kısıtı, TypedDict ile yapısal sözlük, TypeGuard/TypeIs ile daraltma. Senior bunlarla 'mümkün olmayan durumu compile-time'da imkansız' hale getirir.
- @overload: aynı fonksiyonun çoklu imzası, implementasyon ayrımı
- Literal tipleri: izinli değer kümeleri, enum alternatifi
- TypedDict: yapısal sözlük şekli, total=False, Required/NotRequired, ReadOnly
- Unpack[TypedDict] ile **kwargs tipleme (PEP 692)
- TypeVarTuple ve Unpack (PEP 646): variadic generics, shape tiplemesi
- Type narrowing: isinstance, TypeGuard ve TypeIs (PEP 742) farkı
- Final, ClassVar, Annotated (PEP 593) ile metadata
- NewType ile nominal tipleme, type alias vs NewType
- Runtime'da tip okuma: get_type_hints, typing.get_args/get_origin
- cast, assert_type, reveal_type ile statik kontrol debug

### Dataclasses, NamedTuple ve Veri Taşıyıcı Tasarımı  `[intermediate/browser]`
_Neden senior:_ Boilerplate'siz, doğru __eq__/__repr__/__hash__ ile veri sınıfı üretmek senior'ın günlük aracıdır. frozen, slots, field özelleştirmeleri ve __post_init__ ile değişmez/validasyonlu value object'ler kurar (DDD'nin temeli).
- @dataclass: otomatik __init__/__repr__/__eq__ üretimi
- field(): default, default_factory, init, repr, compare, kw_only
- frozen=True ile immutable value object, hashability
- slots=True (3.10+) ile bellek-verimli dataclass
- __post_init__ ile türetilmiş alanlar ve validasyon
- NamedTuple (typed) vs dataclass vs plain class: ne zaman hangisi
- Pattern matching ile dataclass: __match_args__
- Dataclass'ın 'code smell' olabileceği durumlar (anemic model)

### Metaclasses ve Class Metaprogramming — Class Yaratımını Ele Geçirmek  `[expert/browser]`
_Neden senior:_ Metaclass 'Python'ın en derin ucu'dur ve nadiren gerekir — ama Django ORM, ABCMeta, enum gibi framework'lerin temelidir. Senior, metaclass'ı bilir ama modern alternatifleri (__init_subclass__, class decorator) tercih etme yargısına sahiptir.
- Class bir nesnedir: type() üç-argümanlı class factory
- Class yaratım süreci: __prepare__, namespace, __new__, __init__ sırası
- Metaclass yazımı: type'tan türeme, class davranışını özelleştirme
- Import-time vs runtime: metaclass kodu ne zaman çalışır
- __call__ on metaclass: instance yaratımını ele geçirme (singleton vb.)
- ABCMeta ve enum'un metaclass kullanımı (gerçek örnekler)
- Modern alternatifler: __init_subclass__ ve __set_name__ çoğu işi yapar
- Class decorator vs metaclass: hangisi daha basit/yeterli
- 'Metaclass'a gerçekten ihtiyacın yok' — senior'ın yargı kriteri

### Pattern Matching İleri — Structural Pattern Matching (PEP 634)  `[advanced/browser]`
_Neden senior:_ match/case yalnızca switch değil; yapısal yıkım (destructuring) ve tip-tabanlı dallanma aracıdır. Senior, AST/JSON/komut işleyici/state machine gibi yerlerde guard'lar ve class pattern'lerle okunabilir kod yazar.
- match/case temeli: literal, capture, wildcard (_) pattern'leri
- Sequence pattern: [x, *rest], yapısal yıkım
- Mapping pattern: {"key": value} ile dict eşleme
- Class pattern: Point(x=0, y=0) ve __match_args__
- OR pattern (|) ve guard (if) ile koşullu eşleme
- as pattern ile yakalama
- Pattern matching tuzakları: capture vs sabit (dotted name)
- Gerçek senaryolar: JSON/AST işleme, komut yorumlayıcı, state machine
- match'in if/elif'e ne zaman tercih edilmeyeceği

### Fonksiyonel Python ve Birinci Sınıf Fonksiyonlar  `[intermediate/browser]`
_Neden senior:_ Fonksiyonların birinci sınıf olması (first-class) decorator, callback, strategy pattern ve higher-order tasarımın temelidir. Senior, functools/operator ile boilerplate azaltır ve callable çeşitlerini ayırt eder.
- Fonksiyon birinci sınıf nesne: atama, argüman, dönüş değeri olarak
- Higher-order functions: map/filter ve comprehension tercihi
- 9 çeşit callable: function, method, class, instance(__call__), partial...
- functools: partial, reduce, partialmethod
- operator modülü: itemgetter, attrgetter, methodcaller
- Lambda: ne zaman uygun, ne zaman def daha okunabilir
- Positional-only (/) ve keyword-only (*) parametreler (PEP 570)
- Strateji pattern'i fonksiyonlarla (class'sız tasarım)

### async/await ve asyncio — Eşzamanlılık Modeli Derinlemesine  `[expert/mixed]`
_Neden senior:_ I/O-bound iş yükleri (web, ağ, DB) için async senior'ın ekmek-suyudur. Generator'dan native coroutine'e evrim, event loop mekaniği, GIL'in rolü ve 'CPU-bound vs I/O-bound' ayrımını bilmek doğru eşzamanlılık modelini seçmek için şarttır.
- Eşzamanlılık modelleri: thread vs process vs coroutine, GIL'in gerçek etkisi
- Generator'dan native coroutine'e: async def, await mekaniği
- Event loop nasıl çalışır: cooperative scheduling, await noktaları
- awaitable kavramı: coroutine, Task, Future
- asyncio temel: run, gather, create_task, as_completed, TaskGroup (3.11+)
- Async context manager (__aenter__/__aexit__) ve async iterator (__aiter__/__anext__)
- Async comprehension ve async generator
- Eşzamanlılık tuzakları: blocking call, sync kodu async'e karıştırma
- (Pro Mod) concurrent.futures: ThreadPool/ProcessPool, gerçek paralellik
- (Pro Mod) Python 3.13+ free-threading ve 3.14 sub-interpreters (PEP 734)

### Hata Yönetimi İleri — Exception Hiyerarşisi, Groups, Custom Exceptions  `[advanced/browser]`
_Neden senior:_ Senior, exception'ı kontrol akışı değil, sözleşme ihlali sinyali olarak tasarlar. EAFP vs LBYL, exception chaining, exception groups (3.11) ve custom exception hiyerarşisi production dayanıklılığının temelidir.
- Exception hiyerarşisi: BaseException vs Exception, neden bare except kötü
- EAFP vs LBYL: Pythonic hata yaklaşımı
- raise ... from ...: exception chaining, __cause__ vs __context__
- Custom exception hiyerarşisi tasarımı: kütüphane için base exception
- try/except/else/finally semantiği ve her bloğun rolü
- Exception groups ve except* (PEP 654, 3.11): paralel hataları toplama
- Python 3.14: parantezsiz çoklu except (PEP 758), finally'de control-flow uyarısı (PEP 765)
- Bağlam yöneticileri ile hata + kaynak güvenliği
- Logging ile exception: exc_info, traceback modülü

### Modüller, Paketler ve Import Sistemi İçsel Yapısı  `[advanced/browser]`
_Neden senior:_ Circular import, namespace package, lazy import, __all__ ve import-time yan etkileri — bunlar büyük kod tabanlarında senior'ın çözdüğü problemlerdir. Import sisteminin (finder/loader/sys.modules) mekaniğini bilmek mimari kararları doğru verdirir.
- Import mekaniği: sys.modules cache, finder ve loader, sys.path
- Package vs module, __init__.py'nin rolü ve namespace packages (PEP 420)
- __name__ == '__main__' idiyomu ve -m ile çalıştırma
- Absolute vs relative import, circular import nasıl çözülür
- __all__ ve public API yüzeyi kontrolü
- Import-time yan etkileri ve neden kaçınılır (lazy import deseni)
- importlib ile dinamik import ve plugin mimarisi
- Python 3.14: deferred annotation (PEP 649/749) ve annotationlib'in import maliyetine etkisi

### Modern Python 3.12-3.14 Özellikleri ve İleri Görüş  `[expert/mixed]`
_Neden senior:_ Senior, dilin nereye gittiğini takip eder. 3.12-3.14, Python'ın 'tek-thread GIL' kimliğini değiştiriyor (free-threading, JIT, sub-interpreters) ve tipleme/string işlemede yeni paradigmalar (t-strings, deferred annotations) getiriyor. Bu, gelecek 5 yılın senior yetkinliğidir.
- PEP 695 (3.12): yeni jenerik ve type alias sözdizimi (modülde tekrar, derin)
- PEP 698 (3.12): @override decorator
- f-string formalize (PEP 701, 3.12): iç içe quote, çok satır
- t-strings / template strings (PEP 750, 3.14): güvenli SQL/HTML/shell DSL
- Deferred annotation evaluation (PEP 649/749, 3.14): annotationlib, FORWARDREF
- Better error messages: typo önerileri, daha iyi traceback (3.12-3.14)
- (Pro Mod) Free-threading / no-GIL (PEP 703, 3.13 deneysel → 3.14): gerçek thread paralelliği
- (Pro Mod) JIT compiler (PEP 744, 3.13): copy-and-patch JIT
- (Pro Mod) Sub-interpreters (PEP 734, 3.14): InterpreterPoolExecutor, izole paralellik
- Sürüm seçim stratejisi: hangi proje hangi Python, deprecation takibi

### Performans, Profilleme ve CPython Davranışı  `[expert/mixed]`
_Neden senior:_ 'Önce ölç' senior'ın mottosudur. Senior, bir kod parçasının neden yavaş olduğunu (attribute lookup, allocation, GIL contention) profilleyerek bulur ve mikro-optimizasyonun ne zaman değdiğini bilir.
- timeit ve doğru mikro-benchmark kurma (tuzaklar)
- cProfile/profile ve pstats ile hotspot bulma
- Bellek profilleme: tracemalloc, nesne sayımı
- CPython maliyet modeli: attribute lookup, function call overhead, allocation
- __slots__, local değişken cache, builtin'leri yerelleştirme gibi idiyomlar
- Bytecode okuma: dis modülü ile 'ne çalışıyor' analizi
- String/list inşa idiyomları: join vs +, list comp vs loop
- Ne zaman C-extension/numpy/Cython'a geçilir (browser sınırı: Pyodide)
- (Pro Mod) JIT ve free-threading'in performans profiline etkisi

### Test Edilebilir ve Sürdürülebilir Dil Kullanımı — Idiyomatik Tasarım  `[advanced/browser]`
_Neden senior:_ Senior, dil özelliklerini 'yapabildiği için' değil 'sürdürülebilir olduğu için' kullanır. Bu modül, tüm derin özellikleri (descriptor, metaclass, decorator) ne zaman KULLANMAMAK gerektiğini öğretir — mühendislik yargısı.
- Pythonic vs zekice (clever): okunabilirlik > gösteriş
- 'Magic' maliyeti: metaclass/descriptor ne zaman aşırı mühendislik
- Composition over inheritance pratikte: bağımlılık enjeksiyonu
- Dependency inversion ve Protocol ile gevşek bağlama (test edilebilirlik)
- Value object, entity ayrımı (DDD temeli) ve immutability
- Effective Python idiyomları: hangi yapı hangi durumda
- Type hints ile dökümante etme: 'tip = en güncel dokümantasyon'
- Refactoring güvenliği: tipleme + test ile değişimi güvenceleme

**Senior must-know:** Python veri modeli (dunder protokolleri): bir senior, herhangi bir Python sözdiziminin (len, [], +, ==, for, with, in) hangi special method'a çevrildiğini açıklayabilmeli — bu dilin birleştirici teorisidir; is vs == ve referans semantiği: id/kimlik vs eşitlik, aliasing, mutable default argument ve late-binding closure tuzakları — en sık sorulan ve en sık hata yapılan konular; Reference counting + generational GC ikili modeli, referans döngüleri, weakref ve __slots__: bellek/leak debug'ı için zorunlu; Iterator/generator protokolü ve lazy evaluation: bellek-verimli veri pipeline'ları ve async'in temeli; Descriptor protokolü: property/classmethod/method/ORM-field'ların altındaki ortak mekanizma — 'gizli süper güç'; Decorator'ın üç katmanı (parametreli) + functools.wraps + class decorator: tüm modern framework API'lerinin temeli; MRO (C3 linearization) ve super()'in cooperative doğası: çoklu kalıtımda doğru davranış; Modern tipleme bir tasarım aracı olarak: Protocol (structural typing), Generic/PEP 695, ParamSpec, overload, TypedDict, narrowing (TypeIs); async/await + event loop + GIL'in gerçek etkisi; CPU-bound vs I/O-bound ayrımı ve doğru eşzamanlılık modeli seçimi; Python 3.12-3.14 paradigma değişimleri: free-threading (no-GIL), JIT, sub-interpreters, t-strings, deferred annotations — geleceğe hazır senior; Metaclass'ı bilmek AMA modern alternatifleri (__init_subclass__, class decorator, __set_name__) tercih etme yargısı; EAFP felsefesi, exception chaining (raise from) ve exception groups (except*): dayanıklı hata tasarımı; 'Önce ölç': cProfile/timeit/dis/tracemalloc ile profilleme ve CPython maliyet modeli (attribute lookup, allocation, call overhead); Mühendislik yargısı: derin özellikleri NE ZAMAN KULLANMAMAK gerektiği — Pythonic > clever, composition > inheritance

**Çoğu kursun atladığı:** Çoğu kurs special method'ları (dunder) tek tek '__init__, __str__' diye geçer ama bunların TÜMÜNÜN bir VERİ MODELİ protokolü olduğunu, dilin tutarlı arayüz felsefesini hiç anlatmaz; is vs == farkını yüzeysel geçer; int/string interning'in NEDEN bazen True bazen False verdiğini (CPython implementasyon detayı) ve neden buna güvenilmemesi gerektiğini açıklamaz; Mutable default argument ve late-binding closure tuzaklarını ya hiç göstermez ya da 'neden' olduğunu (compile-time scope, default'un bir kez değerlenmesi) açıklamadan ezberletir; Reference counting'i anlatsa bile GENERATIONAL GC, referans döngüleri, weakref ve __del__ tuzaklarını atlar; bellek modelini 'otomatik, düşünme' diye geçer; Descriptor'ları neredeyse hiçbir başlangıç/orta kurs anlatmaz — oysa property/classmethod/method'un ALTINDA descriptor olduğu, dilin en aydınlatıcı bilgisidir; property'yi gösterir ama data vs non-data descriptor önceliğini ve __set_name__'i atlar; Decorator'ı tek katmanlı gösterir; PARAMETRELİ decorator'ın üç-katmanlı closure yapısını ve functools.wraps'ın NEDEN gerekli olduğunu (metadata kaybı) çoğu zaman atlar; super()'i 'parent class çağırır' diye yanlış öğretir; gerçekte MRO'da BİR SONRAKİ sınıfı çağırdığını (cooperative) ve C3 linearization'ı anlatmaz; Tiplemeyi 'list[int] yaz, mypy çalıştır' seviyesinde bırakır; Protocol/structural typing, variance, ParamSpec, overload, TypedDict, TypeIs gibi gerçek senior araçlarına hiç girmez; Metaclass'ı ya hiç anlatmaz ya da 'çok zor' deyip geçer; modern ALTERNATİFLERİ (__init_subclass__, class decorator) ve 'ne zaman gerekmez' yargısını vermez; Generator'ları 'yield = lazy' diye gösterir ama send/throw/close, yield from delegasyonu ve generator'ın async'in atası olduğunu kurmaz; async/await'i 'await koy hızlanır' diye yanlış tanıtır; event loop mekaniğini, GIL'i, CPU-bound vs I/O-bound ayrımını ve blocking-call tuzağını atlar; Python 3.12-3.14'ün getirdiklerini (PEP 695 yeni jenerik sözdizimi, free-threading/no-GIL, t-strings, deferred annotations) tamamen görmezden gelir — kurslar genelde 2-3 sürüm geride kalır; Pattern matching'i 'switch gibi' diye basitleştirir; structural destructuring, class pattern (__match_args__), guard ve capture-vs-constant tuzağını atlar; Performans/profillemeyi hiç öğretmez; senior'ın 'önce ölç' (cProfile/timeit/dis/tracemalloc) refleksini ve CPython maliyet modelini vermez; Mühendislik YARGISINI (bir özelliği NE ZAMAN KULLANMAMAK gerektiği, Pythonic > clever) öğretmez — sadece 'nasıl yapılır' der, 'yapmalı mıyım' demez

---
## Yazilim Muhendisligi Pratikleri (Software Engineering Practices) - Python

**Özet:** Bir Python senioru artik sadece "kod yazan" degil; test edilebilir, surdurulebilir, dogrulanabilir ve dagitilabilir sistem ureten kisidir. 2026 piyasasinda senior beklentisi: (1) Test disiplini - pytest'i derinlemesine (fixtures, parametrize, mocking, coverage gate, TDD, property-based/hypothesis), (2) Git akiskanligi - rebase, conflict cozme, branch stratejisi, temiz PR akisi, (3) Modern tooling - uv + ruff + mypy/pyright + pre-commit ile sifir-friksiyon proje kurulumu, src layout, pyproject.toml tek-dosya konfig, PyPI'ya yayinlama, (4) Tasarim - SOLID, GoF desenleri Python idiyomlariyla, dependency injection, "Architecture Patterns with Python" (repository/service layer/unit of work/message bus/CQRS) ile katmanli mimari ve domain modelleme, (5) Hata ayiklama ve gozlemlenebilirlik - pdb/debugger, yapilandirilmis logging, profiling (cProfile, py-spy, scalene) ve darbogaz bulma, (6) Clean code ve refactoring disiplini. Mevcut zero.md taslagi bu domaini neredeyse hic kapsamiyor (pytest, Git, tasarim desenleri, SOLID, profiling, modern tooling YOK) - bu modul seti taslagin en kritik eksigini doldurur. Cogu Python kursu "calisan kod"da durur; senior farki "dogrulanmis, bakimi yapilabilir, takim olceginde calisan kod"dur. Bu modullerin cogu PRO MOD gerektirir cunku Pyodide/tarayici ortaminda Git CLI, subprocess profiler'lari, pre-commit hook'lari, gercek paket yayinlama ve TaskGroup tabanli async calismaz; sadece saf-Python pytest ve in-process mocking tarayicida simule edilebilir.

### Test Disiplini I: pytest Temelleri ve Test Edilebilir Kod  `[intermediate/browser]`
_Neden senior:_ Senior, kod yazmadan once 'bunu nasil test ederim' diye dusunur. Test edilemeyen kod = uretilemeyen kod. pytest sektorde de-facto standart; unittest'i bilmek yetmez, idiyomatik pytest sart.
- Neden test yazariz: regresyon, dokuman, tasarim baskisi (test yazilamiyorsa tasarim kotudur)
- pytest kurulumu, test kesfi (test_*.py konvansiyonu), tarayicida pytest calistirma
- assert tabanli sade test yazimi ve pytest'in assert introspection'i (neden unittest.assertEqual'a gerek yok)
- Test anatomisi: Arrange-Act-Assert (AAA) deseni
- pytest.raises ile beklenen exception testi, pytest.approx ile float karsilastirma
- Test izolasyonu: her test bagimsiz, sirasiz, durumsuz olmali
- Marker'lar: @pytest.mark.skip, skipif, xfail; -k ve -m ile test secimi
- Test klasor yapisi: tests/ dizini, conftest.py'nin rolu

### Test Disiplini II: Fixtures, Parametrize ve Mocking Derinligi  `[advanced/browser]`
_Neden senior:_ Fixture hijyeni ve mocking, junior/senior ayrim cizgisidir. PR'da 'fixture scope yanlis, mock gercek davranisi gizliyor' geri bildirimini verebilmek senior isidir.
- Fixture nedir: setup/teardown'u tekrar etmeden paylasma; yield ile teardown
- Fixture scope: function/class/module/session; ne zaman hangisi (maliyet vs izolasyon)
- conftest.py ile fixture paylasimi ve fixture override hiyerarsisi
- Fixture'larin birbirini cagirmasi (composition) ve autouse fixture'lar
- @pytest.mark.parametrize: copy-paste test yerine veri-tabanli test, ids ile okunabilirlik
- Parametrize'i fixture'larla birlestirme (indirect parametrization)
- Mocking neden: yan etkileri (network, DB, saat, dosya) izole etme
- unittest.mock: Mock, MagicMock, patch; patch'i dogru yerde uygulama ('where it is used, not where defined')
- monkeypatch fixture: ortam degiskeni, attribute, dict, sys.path yamalamak
- pytest-mock (mocker) ile daha az boilerplate; spy ile cagri sayisi/argument dogrulama
- Mock anti-pattern'leri: asiri-mocklama, implementasyon detayina baglanma, return_value vs side_effect
- Fakes vs Mocks vs Stubs: ne zaman gercek fake (orn. in-memory repo) tercih edilir

### Test Disiplini III: TDD, Coverage ve Property-Based Testing (hypothesis)  `[advanced/browser]`
_Neden senior:_ TDD ritmi (kirmizi-yesil-refactor) ve property-based dusunce, seniorun test olgunlugunun zirvesidir. Coverage'i metrik degil arac olarak kullanmak; %100 coverage'in yaniltici olabilecegini bilmek senior bilincidir.
- TDD dongusu: Red-Green-Refactor; once test, sonra minimal kod, sonra temizleme
- TDD'nin tasarima etkisi: kucuk, bagimsiz, enjekte edilebilir birimler
- 'TDD in high gear vs low gear': ne zaman ust seviye test, ne zaman birim testi (Architecture Patterns yaklasimi)
- coverage.py ve pytest-cov: satir vs branch coverage; tarayicida coverage olcumu
- Coverage'in yalanlari: %100 line coverage != hatasiz; coverage gate'i CI'da esik olarak kullanma
- Test piramidi: cok birim, az entegrasyon, cok az E2E; ters piramit (ice cream cone) anti-pattern'i
- Property-based testing felsefesi: ornek yerine 'ozellik' dogrulama
- hypothesis ile @given, strategies (integers, text, lists, composite)
- hypothesis'in shrinking'i: minimal karsi-ornek bulma; bulunan hatayi @example ile sabitleme
- Test kokusu (test smells): kirilgan test, yavas test, sirali bagimli test

### Git ve Surum Kontrolu: Senior Is Akisi  `[intermediate/promod]`
_Neden senior:_ Senior, takimin Git tarihini temiz tutar, baskasinin conflict'ini cozer, kotu commit'i kurtarir. 'git reflog ile kayip commit'i buldum' veya 'interactive rebase ile PR'i temizledim' senior refleksleridir. Tarayicida gercek Git CLI yok - PRO MOD sart.
- Git zihinsel modeli: commit = snapshot + parent; branch = pointer; HEAD
- Staging area (index) felsefesi; hunk-level staging (git add -p)
- Branch stratejileri: trunk-based vs Git Flow vs GitHub Flow; ne zaman hangisi
- Anlamli commit: atomik commit'ler, Conventional Commits, iyi mesaj yazimi
- merge vs rebase: tarih dogrulugu vs lineerlik; 'golden rule' (paylasilan dali rebase etme)
- Interactive rebase: squash, fixup, reword, reorder, drop ile PR oncesi tarih temizleme
- Conflict cozme: cakismayi okuma, ours/theirs, rerere, mergetool
- Kurtarma araclari: git reflog, git reset (soft/mixed/hard), git revert, git restore, git cherry-pick
- git bisect ile regresyon avi (hangi commit bozdu)
- Stash, worktree, ve sparse-checkout pratikleri
- PR akisi: kucuk PR, self-review, draft PR, review'a yanit verme kulturu
- CI/CD ile Git: branch protection, required checks, GitHub Actions tetikleyicileri

### Modern Proje Yapisi ve Tooling (uv, ruff, mypy, pre-commit)  `[advanced/promod]`
_Neden senior:_ 2026'da senior, projeyi dakikalar icinde reprodusible sekilde kurar: uv + ruff + mypy + pre-commit. 'Calisan ortam' degil 'herkeste ayni calisan ortam' uretmek senior sorumlulugudur. Tarayicida sanal ortam/subprocess tooling yok - PRO MOD.
- pyproject.toml: tek konfig dosyasi (setup.py/setup.cfg/.flake8/mypy.ini'nin sonu)
- src layout neden: import golgeleme onleme, test izolasyonu, paketleme dogrulugu
- Sanal ortam (venv) kavrami ve neden izolasyon sart
- uv: pip+venv+poetry+pyenv yerine tek arac; uv init, uv add, uv lock, uv sync, lockfile reproducibility
- ruff: flake8+black+isort+pyupgrade yerine; linter + formatter; ruff rule secimi ve noqa
- mypy vs pyright/ty: editorde pyright, CI'da mypy; strict mode'a kademeli gecis
- Type checking pratikleri: Protocol, TypedDict, Generic, ParamSpec; gradual typing
- pre-commit framework: commit oncesi ruff/mypy/test calistirma; CI ile ayni kapilar
- Bagimlilik yonetimi: dependency vs dev-dependency; sürum sabitleme; supply-chain farkindaligi (lockfile, hash)
- Editor/IDE entegrasyonu ve takim genelinde tutarli ayar (.editorconfig)

### Paketleme ve Dagitim: PyPI'ya Yayinlama  `[advanced/promod]`
_Neden senior:_ Senior, kendi kutuphanesini yayinlayabilir, surumler (SemVer), CHANGELOG tutar, geriye uyumlulugu yonetir. Bir paketi 'pip install'lanabilir' hale getirmek ekosisteme katki ve dahili kod paylasiminin temelidir. Tarayicida build/yayin yok - PRO MOD.
- Paket vs modul vs distribution farki; import adi vs paket adi
- Build sistemi: PEP 517/518, build backend (hatchling, setuptools, uv build)
- pyproject.toml metadata: name, version, dependencies, entry points, classifiers
- Surumleme: Semantic Versioning (MAJOR.MINOR.PATCH), surum kaynagi (single source of truth)
- wheel vs sdist; build ile artefakt uretme
- TestPyPI ve PyPI'ya yukleme: uv publish / twine; API token guvenligi
- Trusted publishing (OIDC) ile GitHub Actions'tan parolasiz yayin
- Konsol script'leri (entry points) ile CLI dagitimi
- README, lisans, CHANGELOG; geriye uyumluluk ve deprecation politikasi
- Editable install (-e) ile gelistirme; namespace paketleri

### Clean Code, SOLID ve Refactoring Disiplini  `[advanced/browser]`
_Neden senior:_ Senior'un kodu 6 ay sonra baskasi (veya kendisi) tarafindan kolayca degistirilebilir. SOLID'i Python idiyomlariyla (kalin soyut sinif yerine Protocol, getter/setter yerine property) uygulamak; kod kokusu gorup guvenli refactor yapmak cekirdek senior becerisidir.
- Clean code ilkeleri: anlamli isimlendirme, kucuk fonksiyon, tek sorumluluk, yan etki minimizasyonu
- Kod kokulari (code smells): uzun fonksiyon, primitive obsession, feature envy, shotgun surgery
- SRP - Tek Sorumluluk: degisim nedeni tek olsun; modul/sinif ayristirma
- OCP - Acik/Kapali: Python'da strateji enjeksiyonu, plugin desenleri
- LSP - Liskov: alt tip sozlesmesi; davranissal uyumluluk
- ISP - Arayuz Ayrimi: Python'da Protocol ile kucuk arayuzler
- DIP - Bagimlilik Tersine Cevirme: soyutlamaya bagimlilik, dependency injection'a kopru
- Guvenli refactoring: test kalkani altinda kucuk adimlar; extract function/method, introduce parameter object
- Tasarima karsi premature abstraction; YAGNI, DRY'in dogru/yanlis kullanimi
- 'On Coupling and Abstractions': dusuk coupling icin soyutlama secimi (Architecture Patterns yaklasimi)

### Tasarim Desenleri (GoF) Python Idiyomlariyla  `[advanced/browser]`
_Neden senior:_ Senior, desenleri ezbere degil 'Python'da bunun yerine ne var' bilinciyle kullanir (orn. Singleton yerine modul, Strategy yerine first-class fonksiyon). Desen adlari takim iletisiminin ortak dilidir.
- Desen nedir, ne zaman gerek, ne zaman over-engineering; 'gang of four' baglami
- Yaratimsal: Factory / Factory Method, Abstract Factory, Builder, Singleton (ve Python'da modul-as-singleton)
- Yapisal: Adapter, Decorator (GoF deseni vs Python @decorator farki), Facade, Proxy, Composite
- Davranissal: Strategy (first-class fonksiyonla), Observer (event/callback), State, Command, Template Method, Iterator (Python generator)
- Pythonic alternatifler: duck typing'in cok deseni gereksizlestirmesi; Protocol ile Strategy
- Registry / plugin deseni: entry_points ve dict-tabanli kayit
- Context manager deseni (with) ve __enter__/__exit__
- Dependency Injection vs Service Locator; desenlerin test edilebilirlige etkisi
- Desen kotuye kullanimi: cargo-cult, gereksiz soyutlama maliyeti

### Mimari Desenler: Katmanli Tasarim ve Domain Modelleme (Architecture Patterns with Python)  `[expert/mixed]`
_Neden senior:_ Bir uygulamayi 'view'dan baslayip her seyi karistiran' yapidan; domain, hizmet, altyapi katmanlarina ayirmak senior/staff isidir. Repository + Service Layer + Unit of Work + Message Bus, test edilebilir ve buyuyebilir sistemlerin omurgasidir. Saf domain modeli tarayicida, altyapi (DB, mesaj) PRO MOD'da calisir.
- Domain modelleme: entity, value object, aggregate; is mantigini altyapidan ayirma
- Repository deseni: kalicilik soyutlamasi; in-memory fake repo ile test
- Service layer (use-case) deseni: orkestrasyon ile domain mantigini ayirma
- Unit of Work: islem (transaction) sinirinin atomik soyutlamasi
- Aggregate ve tutarlilik sinirlari (consistency boundaries); optimistic locking
- Coupling ve abstraction: porlar ve adaptorler (hexagonal/ports & adapters)
- Message bus, events ve commands: olay-guidumlu mimari; handler kaydi
- CQRS: okuma/yazma model ayrimi ve neden
- Dependency Injection ve bootstrapping: composition root, container vs manuel DI
- 'TDD high gear/low gear' ile mimariyi test stratejisine baglama
- Mikroservisleri olaylarla entegre etme (external events) ve sinirlar
- Ne zaman bu desenler ASIRI: kucuk uygulamada YAGNI dengesi

### Hata Ayiklama, Logging ve Gozlemlenebilirlik  `[advanced/mixed]`
_Neden senior:_ Senior, print yerine debugger ve yapilandirilmis log kullanir; uretimde olusan hatayi log/trace'ten geri okur. 'Calismiyor' demez, hipotez kurar, izole eder, dogrular. pdb tarayicida sinirli; gercek logging/observability PRO MOD.
- Sistematik hata ayiklama yontemi: tekrar uret, izole et, hipotez kur, dogrula (print-debug otesi)
- pdb/breakpoint(): adim adim, kesme noktasi, post-mortem (pdb.pm), conditional breakpoint
- IDE debugger: watch, call stack, conditional/exception breakpoint
- logging modulu dogru kullanimi: logger hiyerarsisi, level, handler, formatter; print neden kotu
- Yapilandirilmis (structured) logging: JSON log, korelasyon ID; uretim icin
- Exception hijyeni: dar except, exception chaining (raise from), traceback okuma
- warnings modulu ve deprecation yonetimi
- Gozlemlenebilirligin uc ayagi: log, metrik, trace (kavramsal giris)
- assert vs exception; defensive programming dengesi
- Reproducible bug: minimal repro uretme ve regresyon testine cevirme

### Performans ve Profiling: Darbogaz Bulma ve Optimizasyon  `[expert/promod]`
_Neden senior:_ Senior, 'tahminle optimize etmez, olcer'. Darbogazin nerede oldugunu profiler'la bulup, dogru veri yapisi/algoritma/önbellekleme ile cozer. Erken optimizasyonun kotu, dogru zamanli optimizasyonun kritik oldugunu bilir. cProfile/py-spy subprocess gerektirir - PRO MOD.
- Once olc kurali: 'premature optimization' tuzagi; Amdahl yasasi
- Zaman karmasikligi (Big-O) ve pratik etkisi; dogru veri yapisi secimi (list vs set vs deque)
- timeit ile mikro-benchmark; tuzaklari (warm-up, garbage)
- cProfile + pstats ile fonksiyon-seviye profilleme; snakeviz ile gorsellestirme
- Satir-seviye profiling (line_profiler) ve bellek profili (memory_profiler, tracemalloc)
- Ornekleme tabanli profiler: py-spy (uretimde, kod degistirmeden), scalene (CPU+GPU+bellek)
- Onbellekleme: functools.lru_cache / cache; memoization; cache invalidation
- CPython performans modeli: yorumlayici maliyeti, attribute lookup, ufak optimizasyonlar
- GIL ve es-zamanlilik secimi: CPU-bound icin multiprocessing, IO-bound icin asyncio/threads
- Vektorlestirme: numpy/pandas ile dongu yerine vektor; ne zaman C/Cython/numba

### Es-Zamanlilik: asyncio, Yapilandirilmis Concurrency ve Paralellik  `[expert/promod]`
_Neden senior:_ Senior, IO-bound ve CPU-bound problemini ayirt eder; asyncio/threading/multiprocessing arasinda dogru secimi yapar. Modern (3.11+) yapilandirilmis concurrency (TaskGroup) ile sizinti ve sessiz hatayi onler. Gercek async sunucu/paralellik PRO MOD gerektirir.
- Concurrency vs parallelism; IO-bound vs CPU-bound ayrimi
- GIL gercegi: neden thread'ler CPU-bound'da paralel degil; free-threaded Python (3.13+) farkindaligi
- threading temelleri ve tuzaklari (race condition, lock, deadlock)
- multiprocessing ve concurrent.futures (ProcessPoolExecutor/ThreadPoolExecutor)
- async/await zihinsel modeli: event loop, coroutine, awaitable
- asyncio temel API: gather vs as_completed; timeout, cancellation
- Yapilandirilmis concurrency: asyncio.TaskGroup (3.11+) ve neden gather'dan guvenli (hata yayilimi, otomatik iptal)
- Senkronizasyon: asyncio.Lock/Semaphore/Queue; backpressure
- Yaygin async tuzaklari: bloklayan cagri event loop'u dondurur; sync/async koprusu (run_in_executor)
- Hata yonetimi: ExceptionGroup ve except* (3.11+)
- Ne zaman async, ne zaman thread, ne zaman process (karar agaci)

**Senior must-know:** pytest'i derinlemesine: fixture scope/composition, parametrize, mocking (patch'i dogru yere uygulama), monkeypatch, coverage'i metrik degil arac olarak kullanma; TDD ritmi (Red-Green-Refactor) ve property-based testing (hypothesis) ile dusunme; Git'te interactive rebase, conflict cozme, reflog/bisect ile kurtarma ve temiz PR akisi; Modern tooling: uv + ruff + mypy/pyright + pre-commit ile reproducible proje; src layout; pyproject.toml tek konfig; SOLID'i Python idiyomlariyla uygulama (Protocol, property, first-class fonksiyon) ve guvenli refactoring; GoF desenleri + Pythonic alternatifleri (Singleton yerine modul, Strategy yerine fonksiyon); Katmanli mimari: repository, service layer, unit of work, message bus, dependency injection (Architecture Patterns with Python); print degil debugger (pdb/IDE) ve yapilandirilmis logging; traceback ve exception chaining okuma; Once olc sonra optimize: cProfile/py-spy/scalene ile darbogaz bulma, lru_cache, dogru veri yapisi; Concurrency karar agaci: IO-bound=asyncio, CPU-bound=multiprocessing; GIL gercegi; TaskGroup ile yapilandirilmis concurrency; PyPI'ya paket yayinlama, SemVer, deprecation/geriye uyumluluk yonetimi; Dependency injection ile test edilebilir tasarim; mock yerine fake (in-memory) tercihinin ne zaman dogru oldugu

**Çoğu kursun atladığı:** Cogu kurs 'calisan kod'da durur; testi (ozellikle pytest fixture/mocking/parametrize) hic ogretmez veya yuzeysel unittest gosterir; TDD, property-based testing (hypothesis) ve test piramidi neredeyse hicbir baslangic kursunda yok; Git genelde 'add/commit/push' duzeyinde kalir; rebase, conflict cozme, reflog, bisect, branch stratejisi atlanir; Modern tooling (uv, ruff, mypy strict, pre-commit) ve src layout cogu eski kursta yok; hala pip+venv+setup.py anlatiliyor; SOLID ve tasarim desenleri Java/C++ baglaminda veya hic anlatilir; Pythonic alternatifler (Protocol, modul-singleton, fonksiyon-strategy) verilmez; Katmanli mimari/domain modelleme (repository, service layer, UoW, message bus, DI) baslangic kurslarinda tamamen yok; Profiling ve performans olcumu (cProfile, py-spy, scalene, lru_cache) atlanir; 'tahminle optimize' aliskanligi birakir; Debugger (pdb/breakpoint) ve yapilandirilmis logging ogretilmez; herkes print() ile debug eder; Mock anti-pattern'leri (asiri-mock, implementasyon detayina baglanma, fake vs mock secimi) hic tartisilmaz; asyncio anlatilsa bile GIL gercegi, IO vs CPU-bound karari ve modern TaskGroup/ExceptionGroup (3.11+) atlanir; PyPI'ya gercek paket yayinlama, SemVer, deprecation politikasi ve trusted publishing (OIDC) ogretilmez; Coverage genelde '%100 hedef' diye yanlis ogretilir; coverage'in yalanlari ve branch coverage ayrimi anlatilmaz
