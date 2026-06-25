# Müfredat Gap Raporu (eksik ders + proje)

_10 faz-denetçisi, senior-complete referansa karşı. ADD=eksik ders, PROJECT=proje._

I now have a clear understanding of both the existing lessons' depth (beginner-to-intermediate, well-structured but not exhaustive) and the senior-level reference. I have everything needed to produce the comprehensive gap audit. Let me write the final output.

## 01-baslangic

KAPSAM: 4 mevcut ders (python-nedir, nasil-calisir, ilk-program, bu-uygulamayi-kullanma); kurulum/zihinsel-model var ama problem cozme metodolojisi, hesaplama modeli, CLI/REPL ve gelistirme ortami hijyeni eksik.

ADD 01-baslangic/problem-cozme.mdx | Problem Cozme ve Pseudocode | Senior kodu yazmadan once decomposition/pattern-recognition/pseudocode ile dusunur; bu altyapi olmadan ileri konular ezbere kalir.
ADD 01-baslangic/zihinsel-model.mdx | Hesaplama Modeli: Girdi-Islem-Cikti, State ve Mutation | "Degisken = etiket, kutu degil" ve durum/degisim zihinsel modeli, referans vs deger kavramina ilk bakis production bug sezgisinin temelidir.
ADD 01-baslangic/repl-ve-arac.mdx | REPL, Python Surumleri ve Calistirma Yollari | python -m, REPL/script farki, hangi proje hangi surum (deprecation takibi) senior'in gunluk ortam bilincidir.
ADD 01-baslangic/hata-okuma-zihniyeti.mdx | Hata Ayiklama Zihniyeti: Hipotez-Test-Daralt | Traceback okuma + bilimsel debugging dongusu (hipotez kur, test et, daralt) ileri tum modullerin ortak becerisidir.
PROJECT 01-baslangic/proje-sayi-tahmin-mantigi.mdx | Sayi Tahmin Oyunu Mantigi (pseudocode) | problem cozme + pseudocode + hesaplama modeli + ilk program; kod yazmadan once akisi tasarlama pratigi.

## 02-temeller

KAPSAM: 6 mevcut ders (degiskenler, veri-tipleri, aritmetik, metinler, tip-donusumu, ilk-grafik); temel tipler/string/aritmetik saglam ama sayisal gercek (IEEE-754), bytes/Unicode ve bitwise tamamen eksik.

ADD 02-temeller/sayilarin-gercegi.mdx | Sayilarin Gercegi: IEEE-754, 0.1+0.2 ve Decimal | "0.1+0.2 != 0.3 neden", math.isclose, decimal/fractions ile para/finans hesabi — bilmeyince para/olcum kodunda sessiz hata uretilir.
ADD 02-temeller/sayi-sistemleri-bitwise.mdx | Ikili/Hex Sistemler ve Bitwise Operatorler | binary/hex, two's complement, &/\|/^/~/<</>> ve flag/mask/permission kullanimi; Python int'in arbitrary-precision farki senior'in CS temelidir.
ADD 02-temeller/metin-vs-byte.mdx | Metin vs Byte: str, bytes, Encoding | str/bytes ayrimi (Python 3 temel karari), encode/decode ve UnicodeDecodeError teshisi; encoding bilmeyen production'da veri bozar.
ADD 02-temeller/unicode-mojibake.mdx | Unicode, Mojibake ve Turkce Karakter Tuzaklari | UTF-8/Latin-1, mojibake onarimi, NFC/NFD normalizasyon, Turkce i/I ve casefold tuzagi — Turkce icerikli sistemlerde kritik.
ADD 02-temeller/string-derinlik.mdx | String Derinligi: Immutability, join vs + ve Formatlama | String'in immutable olusu, "+" ile O(n^2) concat tuzagi ve "".join() refleksi, format-spec mini-dili senior idiyomudur.
ADD 02-temeller/girdi-dogrulama.mdx | Girdi Dogrulama ve Guvenli input() | input() ile gelen verinin trust-boundary olusu, dogrulama/coercion ve hatali girdiye dayaniklilik; her uretim kodunun ilk savunma hatti.
PROJECT 02-temeller/proje-birim-cevirici.mdx | Birim/Para Cevirici (Decimal ile) | Decimal + tip donusumu + formatlama + girdi dogrulama; float yuvarlama hatasinin neden tehlikeli oldugunu yasatir.
PROJECT 02-temeller/proje-metin-analiz.mdx | Metin Analiz Araci (karakter/kelime/encoding) | string metotlari + bytes/encoding + Unicode; gercek metni isleyip mojibake'yi gozlemleme.

## 03-veri-yapilari

KAPSAM: 6 mevcut ders (listeler, dilimleme, tuple, set, sozluk, hangi-yapi); dort temel yapi iyi ama Big-O maliyet sezgisi, collections araç kutusu, comprehension ve iç yapı (hash/dynamic array) eksik — "hangi yapi" karari complexity'siz veriliyor.

ADD 03-veri-yapilari/big-o-sezgisi.mdx | Big-O Sezgisi ve Gizli Maliyetler | "list in O(n) vs set in O(1)", list.insert(0)/pop(0) maliyeti, amortized append O(1); veri yapisi karari complexity olmadan tahmine kalir (kritik on-kosul).
ADD 03-veri-yapilari/comprehension.mdx | List/Dict/Set Comprehension | Pythonic doniturme/suzme idiyomu, ic ice comprehension ve okunabilirlik siniri; map/filter yerine tercih edilen senior refleksi.
ADD 03-veri-yapilari/generator-ifadesi.mdx | Generator Ifadeleri ve Lazy Degerleme | () ile lazy comprehension, list comp ile bellek karsilastirmasi; milyonlarca satirda MemoryError yerine O(1) bellek refleksi.
ADD 03-veri-yapilari/collections-arac-kutusu.mdx | collections: Counter, defaultdict, deque, namedtuple | dict.get(k,0)+1 yerine Counter, gruplama icin defaultdict(list), O(1) iki-uclu kuyruk icin deque; senior refleksle dogru yapiyi secer.
ADD 03-veri-yapilari/dict-set-ic-yapi.mdx | dict/set Ic Yapisi: Hash, Hashable ve Siralama | Hash tablosu/collision, hashable olma sarti, dict ekleme sirasi (3.7+) ve neden O(1) arama; "neden anahtar hashable olmali" sorusunun cevabi.
ADD 03-veri-yapilari/unpacking.mdx | Unpacking, Yildizli Atama ve Iterable Cozumleme | a,*rest=...; nested unpacking; * ile fonksiyon argumani yayma — Pythonic veri cozumleme senior imzasidir.
PROJECT 03-veri-yapilari/proje-kelime-frekansi.mdx | Kelime Frekansi Sayaci | Counter + comprehension + sozluk + siralama; gercek metinde en sik kelimeleri bulma, list vs set vs dict karari.
PROJECT 03-veri-yapilari/proje-envanter.mdx | Mini Envanter Yonetimi | nested dict + tuple + set uyelik testi + dogru yapi secimi; "hangi yapi ne zaman" kararini gercek senaryoda uygulama.

## 04-kontrol-akisi

KAPSAM: 5 mevcut ders (kosullar, for, while, break/continue/pass, match-case); akis kontrolu eksiksiz gibi ama truthiness/operator inceligi, iteration protokolu ve enumerate/zip otesi iterasyon araçları eksik.

ADD 04-kontrol-akisi/truthiness.mdx | Truthiness, Kisa-Devre ve Operator Incelikleri | __bool__/__len__ fallback, falsy degerler, "and/or" kisa-devre ve "x = a or default" idiyomu, "is None" vs "== None", zincirli karsilastirma — sik hata yapilan inceliklerdir.
ADD 04-kontrol-akisi/iterasyon-protokolu.mdx | Iterasyon Protokolu: for Aslinda Ne Yapar | iter()/next()/StopIteration, iterable vs iterator, iterator tukenmesi; for'un arka planini bilmeyen generator/comprehension'i gercekten anlayamaz.
ADD 04-kontrol-akisi/itertools-temeli.mdx | itertools ile Akilli Donguler | chain, islice, groupby (on-kosul siralama!), product (ic ice dongu duzlestirme), pairwise, accumulate; senior bellek-verimli iterasyon kurar.
ADD 04-kontrol-akisi/dongu-else-walrus.mdx | Dongu-else, walrus (:=) ve Akis Idiyomlari | for/while-else semantigi, "while (line := f.readline())" walrus deseni; az bilinen ama okunabilirlik artiran senior araclari.
PROJECT 04-kontrol-akisi/proje-metin-macera.mdx | Metin Tabanli Macera Oyunu | match-case + while + kosullar + truthiness; durum makinesi mantigiyla dallanma pratigi.

## 05-fonksiyonlar

KAPSAM: 6 mevcut ders (temel, argumanlar, kapsam, ozyineleme, lambda-fonksiyonel, tip-ipuclari); fonksiyon temeli iyi ama closure derinligi, mutable-default tuzagi, first-class/callable cesitleri, functools ve generator fonksiyonlari eksik.

ADD 05-fonksiyonlar/closure-late-binding.mdx | Closure ve Late-Binding Tuzagi | __closure__/cell, serbest degisken, dongude lambda ile gec-baglama tuzagi ve default-arg cozumu — her senior'in aciklamasi gereken klasik tuzak.
ADD 05-fonksiyonlar/mutable-default.mdx | Mutable Default Argument Tuzagi | "def f(x=[])" neden tehlikeli (default bir kez degerlenir), None-sentinel cozumu; en sik junior hatalarindan, compile-time sebebiyle.
ADD 05-fonksiyonlar/parametre-turleri.mdx | Positional-only (/), Keyword-only (*) ve API Tasarimi | PEP 570 parametre turleri, "/" ve "*" ile cagri sozlesmesi zorlama; saglam API tasarimi senior imzasidir.
ADD 05-fonksiyonlar/first-class-callable.mdx | Birinci Sinif Fonksiyonlar ve Callable Cesitleri | Fonksiyonu atama/argüman/donus degeri yapma, 9 cesit callable, __call__ ile callable nesne; strategy/callback tasariminin temeli.
ADD 05-fonksiyonlar/functools-operator.mdx | functools ve operator: partial, reduce, itemgetter | partial ile API adaptasyonu, reduce ne zaman, sorted(key=attrgetter(...)) idiyomu; boilerplate azaltan senior araclari.
ADD 05-fonksiyonlar/generator-fonksiyon.mdx | Generator Fonksiyonlari ve yield | yield ile durdur/devam, durum saklama, lazy pipeline, yield from delegasyonu; async/await'in atasi ve bellek-verimli veri isleme.
ADD 05-fonksiyonlar/dekorator-temeli.mdx | Dekorator Temeli ve functools.wraps | @ acilimi, sarmalama, functools.wraps zorunlulugu, parametreli dekorator (3 katman); Flask/FastAPI/pytest API'lerinin temeli.
PROJECT 05-fonksiyonlar/proje-mini-arac-kutusu.mdx | Fonksiyonel Mini Arac Kutusu (retry/timing dekorator) | dekorator + closure + *args/**kwargs + functools; retry-with-backoff ve timing dekoratorleri yazma.

## 06-hata-yonetimi

KAPSAM: 5 mevcut ders (hata-turleri, try-except, raise, finally-else, eafp-lbyl-debug); EAFP/LBYL ve temel akis var ama exception hiyerarsisi tasarimi, chaining (raise from), context manager ve logging eksik.

ADD 06-hata-yonetimi/exception-hiyerarsi.mdx | Exception Hiyerarsisi ve Custom Exception Tasarimi | BaseException vs Exception, neden bare/genis except yutma anti-pattern, kutuphane icin base-exception tasarimi; exception = public API sozlesmesi.
ADD 06-hata-yonetimi/exception-chaining.mdx | Exception Chaining: raise from, __cause__ vs __context__ | "raise X from e" ile baglam koruma, kayip traceback problemi; production'da koku-neden takibinin temeli.
ADD 06-hata-yonetimi/context-manager.mdx | Context Manager: with, __enter__/__exit__, contextlib | Kaynak sizintisini (dosya/lock/transaction) onlemenin Pythonic yolu, @contextmanager ve contextlib.suppress/ExitStack; senior kaynak guvenligi araci.
ADD 06-hata-yonetimi/logging-temeli.mdx | logging: print Yerine Production Loglama | Seviyeler, getLogger(__name__), logger.exception ile exc_info, "cift log" anti-pattern; print ile debug eden senior degildir.
ADD 06-hata-yonetimi/saglamlik-desenleri.mdx | Dayaniklilik Desenleri: retry, timeout, graceful degradation | Gecici hatada retry/backoff, kismi basarisizlikta graceful degradation, hatayi yutmama; uretim dayanikliliginin kavramsal temeli.
PROJECT 06-hata-yonetimi/proje-saglam-csv-isleyici.mdx | Dayanikli CSV/Veri Isleyici | try/except/else/finally + custom exception + context manager + logging; bozuk satirlari atlayip raporlayan dayanikli pipeline.

## 07-moduller

KAPSAM: 5 mevcut ders (import-temeli, kendi-modulun, name-main, paket-yonetimi, standart-kutuphane); import temeli ve venv var ama import sistemi ic yapisi, circular import, __all__/public API ve standart kutuphane derinligi (datetime/enum) eksik.

ADD 07-moduller/import-sistemi-ic-yapi.mdx | Import Sistemi Ic Yapisi: sys.modules, sys.path, paket | finder/loader/sys.modules cache, package vs module, __init__.py rolu ve namespace package; mimari kararlari dogru verdirir.
ADD 07-moduller/circular-import.mdx | Circular Import ve Import-Time Yan Etkileri | Dairesel import nasil cozulur, import-time yan etkilerinden kacinma, lazy import deseni; buyuk kod tabaninda senior'in cozdugu klasik problem.
ADD 07-moduller/public-api.mdx | __all__ ve Public API Yuzeyi | __all__ ile public yuzey kontrolu, "_" konvansiyonu, "from x import *" davranisi; kutuphane tasariminda API sozlesmesi.
ADD 07-moduller/datetime-zaman.mdx | datetime ve zoneinfo: Zamani Dogru Yapmak | naive vs aware ayrimi, UTC-her-yerde prensibi, zoneinfo (pytz oldu), DST tuzaklari, monotonic vs time; tarih/saat production'da en cok bug ureten alandir.
ADD 07-moduller/enum.mdx | enum: Sabitleri Dogru Modellemek | Magic-string yerine Enum/IntEnum/StrEnum/Flag, auto(), durum makinesi/izin-bayragi deseni; senior kod tabaninda magic-number kabul edilmez.
ADD 07-moduller/proje-yapisi-tooling.mdx | Modern Proje Yapisi: pyproject.toml, src-layout, ruff/mypy | pyproject.toml tek-konfig, src-layout neden, ruff/mypy kavramsal tanitimi; reproducible proje kurma senior sorumlulugu (kavramsal/Pro-Mod).
PROJECT 07-moduller/proje-cok-modullu-cli.mdx | Cok Modullu Mini CLI Araci | kendi modulun + __name__ + __all__ + argparse + standart kutuphane; paketlenmis, calistirilabilir bir CLI projesi.

## 08-dosyalar

KAPSAM: 4 mevcut ders (dosya-okuma-yazma, pathlib, json, csv); temel I/O ve iki format var ama dosya iç incelikleri (encoding/newline/atomik yazma), pickle güvenliği, config formatları ve büyük dosya akışı eksik.

ADD 08-dosyalar/encoding-newline.mdx | Dosya Incelikleri: encoding, newline, BOM, CRLF/LF | open()'da encoding zorunlulugu, csv'de newline='' tuzagi, BOM ve satir-sonu farklari; cross-platform veri bozulmasini onler.
ADD 08-dosyalar/atomik-yazma.mdx | Guvenli/Atomik Dosya Yazma ve TOCTOU | temp+os.replace ile atomik yazma, yaris kosulu (TOCTOU), tempfile guvenligi; yarida kesilen yazimda veri kaybini onleyen senior bilgisi.
ADD 08-dosyalar/pickle-guvenlik.mdx | Serileştirme Guvenligi: pickle, json ve RCE | pickle'in arbitrary-code-execution riski (guvenilmeyen veriyi ASLA load etme), lambda/closure picklenmez, json/JSON-Schema alternatifi; klasik RCE acigi.
ADD 08-dosyalar/buyuk-dosya-akis.mdx | Buyuk Dosya: Satir-Satir ve Lazy Okuma | Tum dosyayi belege yemek yerine iteratif okuma, generator ile streaming, csv iteratif okuma; MemoryError yerine O(1) bellek refleksi.
ADD 08-dosyalar/config-formatlari.mdx | Konfigurasyon: tomllib, env ve Format Karari | tomllib (3.11+, pyproject standardi), os.environ/.env, TOML vs YAML vs JSON vs INI karari; 12-factor "config koddan ayri" prensibi.
PROJECT 08-dosyalar/proje-not-defteri.mdx | Kalici Not/Gorev Defteri (JSON store) | dosya okuma-yazma + json + pathlib + atomik yazma; veriyi diske guvenli persist eden mini CRUD uygulamasi.
PROJECT 08-dosyalar/proje-log-analiz.mdx | Log Dosyasi Analiz Araci | buyuk dosya akisi + re/string + Counter + csv cikti; gercek log'u streaming ile isleyip ozet rapor uretme.

## 09-oop

KAPSAM: 7 mevcut ders (class-nedir, metotlar, ozel-metotlar, encapsulation, inheritance, polymorphism-abstraction, dataclass-tip); OOP cekirdegi guclu ama veri-modeli butunlugu (__eq__/__hash__), MRO/super gercegi, kimlik/kopya, classmethod/staticmethod ve ABC/Protocol eksik.

ADD 09-oop/kimlik-mutability-kopya.mdx | Kimlik, Mutability ve Kopya: is vs ==, Shallow/Deep Copy | "Degisken etikettir", id/is/==, int/string interning, aliasing, copy.copy vs deepcopy, savunmacı kopyalama; production'in en sinsi bug sinifi (paylasilan mutable state).
ADD 09-oop/veri-modeli-protokolu.mdx | Veri Modeli: Dunder'lar Bir Protokoldur | len()/[]/+/==/for/with hepsi dunder cagirir; __eq__/__hash__ sozlesmesi (birini ezersen digeri), NotImplemented, total_ordering; dilin birlestirici teorisi.
ADD 09-oop/mro-super.mdx | MRO, super() ve Cooperative Inheritance | super() "parent degil MRO'da sonrakini cagirir", C3 linearization, diamond problem, mixin tasarimi, __init_subclass__; super() yaygin yanlis ogreniliyor (kritik).
ADD 09-oop/classmethod-staticmethod.mdx | classmethod, staticmethod ve Alternatif Constructor'lar | @classmethod/@staticmethod farki, cls ile alternatif constructor (from_json vb.), factory deseni; senior class API tasariminin gunluk araci.
ADD 09-oop/abc-protocol-duck.mdx | Arayuz Tasarimi: Duck Typing, ABC ve Protocol | duck typing (davranissal), abc.ABC/@abstractmethod (nominal), typing.Protocol (structural); collections.abc hiyerarsisi ile dogru tip turetme.
ADD 09-oop/composition-vs-inheritance.mdx | Composition over Inheritance ve Delegasyon | Kalitim yerine kompozisyon/delegasyon ile esnek tasarim, built-in subclass tuzaklari (dict/list), UserDict; senior tasarim yargisi.
ADD 09-oop/slots-bellek.mdx | __slots__ ve Bellek Bilinci | __slots__ ile __dict__ kaldirma, ne zaman kullanilir/kullanilmaz, kalitim etkilesimi; cok-instance senaryolarinda bellek tasarrufu.
ADD 09-oop/ne-zaman-kullanmamali.mdx | Muhendislik Yargisi: Ne Zaman OOP/Magic KULLANMAMALI | "yapabilirim != yapmaliyim", Pythonic > clever, anemic dataclass smell, asiri-soyutlama; senior'i staff'tan ayiran yargi katmani (referansta kayip cekirdek modul).
PROJECT 09-oop/proje-test-edilebilir-tasarim.mdx | Test Edilebilir Tasarim: Bagimlilik Enjeksiyonu + Protocol | Protocol + composition + dependency inversion + pytest sezgisi; in-memory fake repo ile test edilebilir, framework'ten bagimsiz tasarim.
PROJECT 09-oop/proje-mini-orm.mdx | Mini Kayit/ORM-Benzeri Katman | dataclass + dunder + classmethod constructor + json persist; veri modeli + serileştirme + alternatif constructor birlestiren bitirme projesi.

---

NOT (cross-cutting / faz disi ama Faz A'yi etkileyen siralama): (1) Big-O sezgisi (03) ve dekorator/closure (05) erken verilmeli — sonraki tum kararlar bunlara dayaniyor. (2) Temel test disiplini (pytest, AAA, pytest.raises) muhtemelen ayri bir track olarak Faz A sonuna eklenmeli; su an hicbir track'te yok ve "9 track test'siz kod yazip sonra test ogren" anti-pattern'i olusuyor (curriculum-critique C2, kritik). Bu Faz A track listesinde yer almadigindan ayri bir track/faz karari gerektirir.

I now have complete coverage of existing lessons and reference material. Let me compose the audit output.

## 10-pythonic

KAPSAM: Mevcut 5 ders (comprehension, generator, iterator, itertools, map-filter) iterasyon ve fonksiyonel temeli iyi kapsiyor; ancak fonksiyonel tasarimin senior katmani (operator modulu, callable cesitleri, parametre turleri), lazy pipeline mimarisi ve generator'in iki yonlu (send/throw/close) dogasi eksik.

ADD 10-pythonic/operator-modulu.mdx | operator modulu (itemgetter/attrgetter/methodcaller) ve 9 cesit callable | `sorted(key=attrgetter('x'))` idiyomu ve lambda yerine operator senior refleksidir; callable cesitlerini ayirt etmek API tasariminin temeli.
ADD 10-pythonic/parametre-turleri.mdx | Positional-only (/) ve keyword-only (*) parametreler (PEP 570) | API tasariminda `/` ve `*` ile cagri sozlesmesini zorlamak senior imzasidir; kutuphane yazimi icin kritik.
ADD 10-pythonic/yield-ileri.mdx | yield from delegasyonu ve generator send/throw/close (iki yonlu generator) | Generator'in sadece "lazy" degil coroutine atasi oldugunu, delegasyon ve state machine kurabildigini bilmek async'in temelini olusturur.
ADD 10-pythonic/lazy-pipeline.mdx | Generator + itertools ile bellek-O(1) ETL pipeline tasarimi | Milyonlarca satiri listeye yiyip MemoryError almak yerine zincirlenmis lazy pipeline kurmak veri muhendisliginin temel senior becerisidir.
ADD 10-pythonic/iterator-tuzaklari.mdx | Iterator tukenmesi (exhaustion), tee bellek tuzagi, groupby siralama on-kosulu | "groupby'dan once sort gerekir" ve "iterator tek seferlik" en sik yapilan hatalar; senior bunlari refleksle bilir.
ADD 10-pythonic/strateji-fonksiyonel.mdx | First-class fonksiyonlarla strategy pattern, higher-order tasarim, partial vs lambda | Fonksiyonlarin birinci sinif olmasi callback/strategy/DI tasariminin temeli; class'siz esnek tasarim senior idiyomudur.

PROJECT 10-pythonic/proje-log-pipeline.mdx | Lazy log-analiz pipeline'i | comprehension + generator + itertools (islice/groupby/chain) + operator ile buyuk log dosyasini bellege sigdirmadan filtreleyip gruplama.
PROJECT 10-pythonic/proje-csv-akis.mdx | Bellek-dostu CSV donusturucu | Generator pipeline + yield from + functools ile cok-buyuk CSV'yi satir satir okuyup donusturen, sayfalanmis veri ureten arac.

## 11-decorators

KAPSAM: Mevcut 4 ders (closure, decorator-temeli, functools, parametreli-decorator) temel akisi iyi kuruyor; ancak class-tabanli/stateful decorator, stacking sirasi, late-binding closure tuzagi, registration pattern ve singledispatch gibi senior-kritik konular eksik.

ADD 11-decorators/closure-tuzaklari.mdx | Late-binding closure tuzagi ve mutable default argument | Donguede lambda/closure ile degisken yakalama klasik bir bug kaynagi; compile-time scope ve default'un bir kez degerlenmesini aciklamak senior sartidir.
ADD 11-decorators/class-decorator.mdx | Class-tabanli ve stateful decorator (__call__), stacking sirasi | Durum tutan decorator (cagri sayaci, retry-state) ve yiginlanmis decorator'larin uygulanma yonu orta-buyuk kod tabani okumak icin gereklidir.
ADD 11-decorators/registration-pattern.mdx | Registration decorator ve plugin sistemi | Flask route / pytest fixture mantiginin temeli; decorator ile kayit defteri kurmak framework anlamanin anahtaridir.
ADD 11-decorators/singledispatch.mdx | functools.singledispatch / singledispatchmethod ile tip-bazli dispatch | isinstance zincirine Open/Closed alternatifi; tek fonksiyonu tipe gore dallandirmak senior tasarim aracidir.
ADD 11-decorators/pratik-decoratorler.mdx | Production decorator'lari: retry-with-backoff, rate-limit, timing, deprecation, validate | Cross-cutting concern'leri ayirmanin gercek-dunya ornekleri; senior bunlari gunluk olarak yazar/okur.
ADD 11-decorators/cached-property.mdx | cached_property vs lru_cache, instance-method lru_cache bellek sizintisi | lru_cache'i instance metoduna koymak self'i tutar ve bellek sizdirir; senior bu tuzagi ve cached_property/__slots__ etkilesimini bilir.

PROJECT 11-decorators/proje-mini-framework.mdx | Mini route/komut framework'u | Registration decorator + class decorator + parametreli decorator + wraps ile @route('/path') tarzi mini bir dispatch sistemi.
PROJECT 11-decorators/proje-dayaniklilik.mdx | Dayaniklilik decorator kutuphanesi | retry+backoff, timeout, rate-limit, cache decorator'larini stacking ile birlestiren yeniden-kullanilabilir arac kutusu.

## 12-veri-modeli

KAPSAM: Mevcut 6 ders (context-manager, dunder-temeli, is-mutability, mro-super, operator-overloading, property-descriptor) cekirdek veri modelini guclu kuruyor; ancak bellek/GC mekanigi, ABC/Protocol arayuz tasarimi, dataclass derinligi, metaclass farkindaligi, dinamik attribute ve "ne zaman kullanmamali" yargi modulu eksik.

ADD 12-veri-modeli/bellek-gc.mdx | Referans sayimi, generational GC, referans donguleri, weakref, __slots__ | Bellek sizintisi ve referans dongusu debug'i senior sorumlulugu; refcount+GC ikili modeli ve weakref ile cache sizintisi cozumu kritik.
ADD 12-veri-modeli/abc-protocol-duck.mdx | Duck typing, collections.abc hiyerarsisi, ABC (@abstractmethod), Protocol/runtime_checkable | Arayuz tasarimini uc acidan (davranissal/nominal/yapisal) bilmek ve dogru ABC'den tureyip mixin metotlari bedava almak senior tasarim becerisidir.
ADD 12-veri-modeli/dataclass.mdx | dataclass derinligi: field(default_factory), frozen, slots, __post_init__, NamedTuple karsilastirmasi | Mutable-default tuzagi, frozen value object (DDD temeli) ve "ne zaman attrs/pydantic'e gec" karari modern veri modellemenin merkezi; su an hicbir track'te yok.
ADD 12-veri-modeli/dinamik-attribute.mdx | __getattr__ vs __getattribute__, __set_name__, data/non-data descriptor onceligi | Lazy loading, proxy, ORM field erisiminin temeli; attribute arama onceligini bilmek descriptor bilgisinin yarisidir.
ADD 12-veri-modeli/metaclass.mdx | Metaclass farkindaligi: type() 3-arg, __prepare__/__new__/__init__ sirasi, __init_subclass__ ve modern alternatifler | Django ORM/ABCMeta/enum'un sihrini aciklar; senior metaclass'i bilir AMA __init_subclass__/class decorator'i tercih etme yargisina sahiptir.
ADD 12-veri-modeli/exception-tasarimi.mdx | Exception hiyerarsisi tasarimi, raise from (chaining), ExceptionGroup/except* (3.11+), EAFP vs LBYL | Exception'i kontrol akisi degil sozlesme ihlali sinyali olarak tasarlamak, dogru granularite ve zincirleme production dayanikliliginin temelidir.
ADD 12-veri-modeli/ne-zaman-kullanmamali.mdx | Muhendislik yargisi: metaclass/descriptor/decorator asiri-muhendisligi, Pythonic > clever, composition over inheritance | Senior'i staff'tan ayiran "yapabilirim != yapmaliyim" katmani; ham arastirmanin vurguladigi, derin ozellikleri NE ZAMAN kullanmamak gerektigini ogreten kapanis modulu.

PROJECT 12-veri-modeli/proje-vektor-sinif.mdx | Tam veri-modeli vektor/matris sinifi | dunder + operator overloading + __eq__/__hash__ sozlesmesi + frozen dataclass + descriptor validasyonu ile Pythonic bir value object.
PROJECT 12-veri-modeli/proje-orm-mini.mdx | Mini ORM/validation katmani | Descriptor + __set_name__ + __init_subclass__ + Protocol ile alan validasyonu yapan, metaclass'siz mini bir model katmani.

## 13-ileri-tipleme

KAPSAM: Mevcut 4 ders (generics, modern-python, protocol-typeddict, tip-temelleri) Faz B icin dogru hafiflikte (builtin generics, Protocol, TypedDict, PEP 695); ancak gradual typing disiplini, type narrowing ve runtime tip okuma eksik. Variance/ParamSpec/overload kasitli olarak expert'e ertelenmis (critique E1) — bunlari buraya eklemiyorum, expert/farkindalik isareti onerirken.

ADD 13-ileri-tipleme/gradual-typing.mdx | Gradual typing stratejisi, type: ignore disiplini, Any kacis kapilari, mypy/pyright strict | Strict tiplemeye kademeli gecis gercek-dunya becerisidir; Any'yi nerede birakacagini ve type:ignore'u nasil sinirlayacagini bilmek senior disiplinidir.
ADD 13-ileri-tipleme/type-narrowing.mdx | Type narrowing: isinstance, TypeGuard vs TypeIs (PEP 742), assert_never ile exhaustiveness | Daraltma ile "mumkun olmayan durumu compile-time'da imkansiz" yapmak ve exhaustive match denetimi senior tip aracidir.
ADD 13-ileri-tipleme/runtime-tip.mdx | Runtime'da tip okuma: get_type_hints, get_args/get_origin, cast/reveal_type, neden anotasyon != runtime kontrol | Anotasyonlarin calistirmada otomatik dogrulama YAPMADIGINI ve pydantic/dataclass gibi araclarin tipleri nasil okudugunu bilmek kritik bir kavram yanlisini onler.
ADD 13-ileri-tipleme/overload-callable.mdx | @overload ile coklu imza, Callable/ParamSpec/Concatenate ile decorator tipleme (expert/farkindalik) | Kutuphane API'sinin sozlesmesini kodda tasimak ve decorator'lari dogru tiplemek; expert seviyede ama farkindalik gereklidir.

PROJECT 13-ileri-tipleme/proje-tipli-config.mdx | Tam-tipli konfigurasyon yukleyici | TypedDict + Literal + Protocol + narrowing + get_type_hints ile env/dosyadan tipli, dogrulanan config okuyan mypy-strict gecen modul.
PROJECT 13-ileri-tipleme/proje-tipli-event.mdx | Tipli event/komut dispatcher | Generic + Protocol + overload + TypeGuard ile farkli event tiplerini exhaustive sekilde isleyen tip-guvenli dispatcher.

## 14-stdlib

KAPSAM: Mevcut 7 ders (cli-arac, collections, datetime, logging, regex, sayisal-stdlib + collections) yaygin modulleri kapsiyor ama hepsi "syntax" seviyesinde; senior farki olan guvenlik (secrets/pickle/subprocess), production logging (dictConfig/QueueHandler), regex ReDoS, pathlib/dosya atomikligi, serilestirme ve config-yonetimi modulleri tamamen eksik.

ADD 14-stdlib/pathlib-dosya.mdx | pathlib, os/shutil/tempfile/glob, atomik yazma (temp+os.replace), TOCTOU yaris kosulu | os.path string-yumagi yerine pathlib refleksi, cross-platform yol ve atomik dosya yazma ile veri bozulmasini onlemek gunluk senior isidir.
ADD 14-stdlib/guvenlik-temelleri.mdx | secrets vs random, hashlib (parola pbkdf2/scrypt + salt), hmac.compare_digest (timing attack), uuid | Token icin random kullanmak gercek guvenlik acigidir; constant-time karsilastirma ve dogru parola hash'i senior bilmezse uygulamada acik kalir.
ADD 14-stdlib/serilestime-guvenlik.mdx | json (custom encoder/decoder), csv (dialect/newline tuzagi), pickle RCE riski | Guvenilmeyen pickle yuklemek klasik bir RCE acigidir; json'da datetime/Decimal serilestirme ve csv encoding bombasi gunluk veri-degisim tuzaklaridir.
ADD 14-stdlib/regex-ileri.mdx | Catastrophic backtracking / ReDoS, lookahead/lookbehind, named group, VERBOSE, regex'in SINIRLARI | "Calisti gitti" regex ReDoS guvenlik acigi acar; senior non-greedy/atomic mantigini ve HTML/JSON icin regex yerine parser kullanmayi bilir.
ADD 14-stdlib/logging-ileri.mdx | dictConfig, logger hiyerarsisi/propagation (cift-log), structured/JSON logging, QueueHandler, PII maskeleme | basicConfig production'da yetmez; declarative config, non-blocking logging ve hassas veri sizdirmamak observability'nin temelidir.
ADD 14-stdlib/subprocess.mdx | subprocess.run (shell=True DEGIL), shlex.quote, Popen pipe-deadlock, exit code, signal/atexit (Pro Mod) | shell=True shell-injection acigidir; args-list, pipe deadlock ve graceful shutdown (SIGTERM) gercek sistem entegrasyonu becerileridir.
ADD 14-stdlib/config-yonetimi.mdx | tomllib (3.11+), configparser, os.environ, katmanli config (default<dosya<env<CLI), 12-factor | Config'i koddan ayirmak ve secret'i hardcode etmemek senior tasarim kararidir; TOML/YAML/JSON/env trade-off'unu bilmek gerekir.
ADD 14-stdlib/enum.mdx | Enum, IntEnum/StrEnum (3.11+), Flag/IntFlag, auto/unique, sentinel/durum-makinesi | Magic-string/number senior kod tabaninda kabul edilmez; durum makineleri ve bit-bayrakli izinler enum ile modellenir.
ADD 14-stdlib/binary-stdlib.mdx | array, struct (pack/unpack, endianness), memoryview/buffer protokolu, sifir-kopya | Binary protokol parse etmek (network/dosya) ve sifir-kopya bellek senior'in numpy'a gecmeden once stdlib siniri bilgisidir.

PROJECT 14-stdlib/proje-log-arac.mdx | Production-grade log/config CLI araci | argparse + dictConfig + pathlib + tomllib ile katmanli config okuyan, structured log ureten, atomik yazan bir ic-arac.
PROJECT 14-stdlib/proje-guvenli-token.mdx | Guvenli token/imza dogrulama servisi | secrets + hashlib + hmac.compare_digest + json ile API imzasi ureten/dogrulayan, timing-attack'e dayanikli mini modul.

## 15-cs-temelleri

KAPSAM: Mevcut 5 ders (arama-siralama, big-o, recursion-agac, sayilar-unicode, veri-yapilari-cs) CS sezgisini iyi kuruyor; ancak amortized complexity derinligi, heap/priority queue pratigi, graf ileri (Dijkstra/topolojik sort), ag temelleri (TCP/DNS/TLS) ve OS kavramlari (process/thread/GIL/bellek) gibi kavramsal senior altyapisi eksik.

ADD 15-cs-temelleri/amortized-cpython.mdx | Amortized complexity, CPython ic yapilari (list=dynamic array over-allocation, dict/set=hash table), string + vs join O(n^2) | "list.append neden O(1)" ve "list `in` vs set `in`" CPython ic yapisini bilmek mulakat ve gercek performans isinin ortak dilidir.
ADD 15-cs-temelleri/heap-priority.mdx | heapq, oncelik kuyrugu, ne zaman heap (top-k, scheduling, merge) | heapq ile O(log n) oncelik kuyrugu senior'in scheduling/top-k/merge problemlerinde refleks aracidir; mevcut veri-yapilari dersinde sadece deginiliyor.
ADD 15-cs-temelleri/graf-ileri.mdx | Dijkstra sezgisi, topolojik siralama (bagimlilik cozumu), dongu tespiti, agirlikli graf | Bagimlilik grafi, build sistemleri ve yol bulma gercek sistem tasariminin cekirdegi; mevcut recursion-agac sadece BFS/DFS veriyor.
ADD 15-cs-temelleri/ag-temelleri.mdx | Kavramsal ag: TCP/IP, DNS, TLS, HTTP'nin bir araya gelisi, socket vs requests katmani, timeout/retry/backoff | Her dagitik sistem ag uzerinden konusur; bir istegin DNS->TCP->TLS->HTTP yolculugunu ve status/timeout yorumunu bilmek hata teshisinin temelidir.
ADD 15-cs-temelleri/os-kavramlari.mdx | Process vs thread, GIL'in concurrency secimine etkisi, stack/heap, sanal bellek/paging, file descriptor, exit code | "threading neden CPU isini hizlandirmiyor (GIL)" ve "process vs thread ne zaman" sorulari dogru concurrency ve performans kararlarinin on kosuludur.
ADD 15-cs-temelleri/serilestime-format.mdx | Dosya formati karari (CSV/JSON/Parquet/binary), streaming, sikistirma, hash/checksum, atomik yazma | Veriyi diske/aga uyumlu ve guvenli yazip okumak (hangi format ne zaman, buyuk dosyayi akisla) veri tasimanin gunluk gerceğidir.

PROJECT 15-cs-temelleri/proje-bagimlilik-cozucu.mdx | Bagimlilik cozucu (topolojik sort) | Graf + topolojik siralama + dongu tespiti ile paket/gorev bagimliliklarini dogru sirada cozen mini build-sistemi mantigi.
PROJECT 15-cs-temelleri/proje-mini-arama-motoru.mdx | Bellek-dostu kelime indeksi/arama | Hash table + heap (top-k) + Big-O farkindaligi + streaming okuma ile buyuk metinde frekans/relevans siralayan basit arama motoru.

---

NOT: Faz B kapsami disinda kalan (asyncio/threading/multiprocessing, profiling-tracemalloc/cProfile, import sistemi derinligi) konular bilerek listelenmedi — bunlar referansta T30-33 (concurrency/performans fazi) ve SE fazina aittir; bu fazda yalnizca dil-derinligi katmani hedeflendi. Onerilen tum dosya adlari mevcutlarla cakismiyor.

I now have all the reference material I need. Let me compose the audit output. I have:
- Existing lessons in all 5 tracks (with titles/descriptions)
- The raw research domain sections for Data Science+Statistics and Databases+Data Engineering
- The critique with senior gaps

Let me produce the structured Turkish output.

## 16-sql

KAPSAM: Mevcut 6 ders (veritabani-nedir, select, aggregate, join, guncelle-sil, python-sqlite) temel CRUD ve tek-JOIN seviyesini kapsiyor; ancak senior'i junior'dan ayiran ileri SQL (window functions, CTE), index/EXPLAIN, transaction/ACID, veri modelleme/normalizasyon ve veri ambari konularinin tamami eksik — mevcut hali bir "baslangic SQL" kursu, senior data-aware seviyesi degil.

ADD 16-sql/window-fonksiyonlari.mdx | Window Functions (OVER, PARTITION BY, ROW_NUMBER/RANK/LAG/LEAD) | Satir kaybetmeden agregasyon ve "her grupta top-N / running total" senior'i junior'dan ayiran ve her DE/backend mulakatinda cikan cizgidir.
ADD 16-sql/cte-recursive.mdx | CTE ve Recursive CTE (WITH) | Okunabilir karmasik sorgu ve hiyerarsik veri (organizasyon/kategori agaci) ancak recursive CTE ile sorgulanir; senior bunu bilmeden hiyerarsiyi cozemez.
ADD 16-sql/alt-sorgular.mdx | Alt Sorgular (subquery, IN, EXISTS, correlated) | Scalar/correlated subquery ve EXISTS-IN performans farki, set-teorisi diliyle dusunmenin temelidir.
ADD 16-sql/set-operatorleri.mdx | UNION, INTERSECT, EXCEPT ve Upsert (ON CONFLICT) | Kume operatorleri ve upsert/insert-or-update, idempotent veri yazimi icin senior refleksidir.
ADD 16-sql/mantiksal-yurutme-sirasi.mdx | SQL Mantiksal Yurutme Sirasi | FROM→WHERE→GROUP→HAVING→SELECT→ORDER sirasi neden ALIAS'in WHERE'de kullanilamadigini ve HAVING-WHERE farkini aciklar; ezbersiz SQL'in temeli.
ADD 16-sql/join-fanout.mdx | JOIN Fan-out Tuzagi ve LEFT/INNER/OUTER Secimi | Yanlis JOIN secimi veya fan-out sessizce yanlis sayi uretir — uretimdeki en pahali bug turu; satir sayisi sezgisi senior icin zorunlu.
ADD 16-sql/index-explain.mdx | Index, B-tree ve EXPLAIN ile Sorgu Plani | Yavas sorguyu EXPLAIN ile teshis edip dogru index'i koymak senior'in en ayirt edici becerisi; "her seye index" ve WHERE'de fonksiyon/LIKE '%x' anti-pattern'leri burada ogrenilir.
ADD 16-sql/transaction-acid.mdx | Transaction, ACID ve Izolasyon Seviyeleri | Para/stok/rezervasyonda transaction sinirini yanlis cizmek veri bozulmasidir; dirty/non-repeatable/phantom read ve izolasyon trade-off'u mulakatta ve incident'ta olculur.
ADD 16-sql/kilitleme-deadlock.mdx | Kilitleme, MVCC ve Deadlock | SELECT...FOR UPDATE, optimistic vs pessimistic locking ve deadlock'tan tutarli kilit sirasiyla kacinma, eszamanli yazma kritik sistemlerin temelidir.
ADD 16-sql/normalizasyon.mdx | Normalizasyon ve Denormalizasyon (1NF-3NF, OLTP vs OLAP) | Sema tasarimi geri donusu en pahali karardir; senior 3NF'i bilip ne zaman bilincli denormalize edecegini (analitik/raporlama) bilmeli.
ADD 16-sql/veri-modelleme.mdx | Veri Modelleme: Anahtarlar, M:N Iliskiler, Audit Pattern | Surrogate vs natural key, junction tablolar, soft delete/created_at ve jsonb ne zaman — uzun omurlu sema kararlarinin senior temeli.
ADD 16-sql/sql-injection-parametre.mdx | SQL Injection ve Parametre Binding Derinligi | Parametre binding'in (?, named) neden string-format'a karsi tek dogru savunma oldugu; mevcut python-sqlite dersinden ayri, guvenlik-odakli derinlik gerekir.
ADD 16-sql/veri-ambari-scd.mdx | Veri Ambari, Star Schema ve SCD Type 2 | Fact/dimension ayrimi ve "satis anindaki musteri bolgesi" gibi sorular ancak SCD Type 2 (gecmisi koruyan versiyonlama) ile yanitlanir; analitik sistemlerin omurgasi.
ADD 16-sql/nosql-tanitim.mdx | NoSQL Tanitimi: Redis ve MongoDB, CAP Teoremi | "Her seye RDBMS" dogmasindan uzak dogru araci secmek; Redis cache/rate-limit pattern'leri ve embed-vs-reference karari mimari senior kararlaridir.

PROJECT 16-sql/proje-analitik-rapor.mdx | E-ticaret Analitik Rapor Motoru | Window functions + CTE + JOIN fan-out farkindaligi + GROUP BY birlestirerek "her musteri icin top-3 urun, aylik running total, kohort" raporu.
PROJECT 16-sql/proje-sema-tasarimi.mdx | Sifirdan Sema Tasarimi ve Optimizasyon | Normalizasyon + index/EXPLAIN + transaction + constraint'leri birlestirerek bir rezervasyon sistemini modelleyip yavas sorgulari optimize etme.
PROJECT 16-sql/proje-scd2-pipeline.mdx | SCD Type 2 Gecmis Takip Mini-Ambari | Star schema + SCD Type 2 + upsert/idempotency birlestirerek fiyat/bolge degisimini time-travel sorgulariyla raporlama.

## 17-numpy

KAPSAM: Mevcut 5 ders (array-temeli, indeksleme-dilimleme, vektorel-islemler, ufuncs-agregasyon, rastgele) iyi bir cekirdek; ancak senior icin kritik olan view-vs-copy ayrimi, dtype/bellek modeli (overflow, nbytes, C/F-order), broadcasting kurallarinin sistematigi, lineer cebir ve strides derinligi acik birakilmis — "calisti" diyen junior ile "neden bu kopya, bu view" diyen senior arasindaki fark bu derslerde.

ADD 17-numpy/dtype-bellek-modeli.mdx | dtype, Bellek Modeli ve Tamsayi Tasmasi (overflow) | int8 sessiz tasmasi, NaN'in neden float zorunlu kildigi ve nbytes ile bellek ayak izi hesabi — tuhaf sayisal hatalari aciklamanin temeli.
ADD 17-numpy/view-vs-copy.mdx | View vs Copy: Sessiz Bug'larin Ana Kaynagi | Temel dilimlemenin VIEW, boolean/fancy indekslemenin COPY dondurdugunu bilmek; may_share_memory/base ile dogrulama — "neden orijinal array degisti" sorusunun tek cozumu.
ADD 17-numpy/broadcasting-kurallari.mdx | Broadcasting Kurallari ve Sekil Hizalama | Sekil sagdan hizalanir/1 olan eksen genisler kuralini ezbersiz uygulamak ve (n,) vs (n,1) tuzagi; vektorizasyonun kalbi mevcut vektorel-islemler dersinde sezgisel gecilmis, sistematik gerekli.
ADD 17-numpy/eksen-reshape.mdx | Eksen Mantigi, reshape, ravel/flatten, transpose | axis=0/axis=1 sezgisi, reshape'in ne zaman kopya ne zaman view dondurdugu ve expand_dims/swapaxes ile boyut yonetimi.
ADD 17-numpy/lineer-cebir.mdx | Lineer Cebir: dot, matmul (@), inv, solve, einsum | Tum ML yiginin altinda matris carpimi vardir; @ operatoru, solve ile denklem cozme ve einsum ile okunabilir tensor islemleri senior icin gerekli.
ADD 17-numpy/nan-guvenli-ileri.mdx | NaN-Guvenli Fonksiyonlar ve Ileri Indirgemeler | nanmean/nansum, where=/out= ile gecici dizi uretmeden calisma, np.select/clip/digitize — buyuk veride bellek patlamasini onleyen senior araclari.
ADD 17-numpy/strides-bellek-duzeni.mdx | Strides ve Bellek Duzeni (as_strided, ascontiguousarray) | "Neden bu reshape kopya, bu degil" sorusunun cevabi strides'tadir; C-order vs F-order ve bitisiklik (contiguity) performansin temelidir.
ADD 17-numpy/yapilandirilmis-array.mdx | Structured Arrays ve Kayit Dizileri | Heterojen sutunlu binary veriyi (record array) verimli tutmak ve dosya/protokol parse etmek, pandas'a inmeden once stdlib-numpy koprusu icin gerekir.

PROJECT 17-numpy/proje-goruntu-isleme.mdx | Saf NumPy ile Goruntu Isleme | View-vs-copy + broadcasting + indeksleme birlestirerek bir goruntu matrisinde bolge guncelleme, filtre ve kanal islemleri (dongusuz).
PROJECT 17-numpy/proje-mesafe-matrisi.mdx | Vektorel Mesafe Matrisi ve k-NN Cekirdegi | Broadcasting + lineer cebir + argsort birlestirerek iki nokta kumesi arasinda oklid mesafe matrisini dongusuz hesaplayip en yakin komsulari bulma.
PROJECT 17-numpy/proje-monte-carlo.mdx | Monte Carlo Simulasyonu | Rastgelelik (default_rng + seed) + vektorizasyon + agregasyon birlestirerek pi tahmini ve tekrarlanabilir olasilik simulasyonu.

## 18-pandas

KAPSAM: Mevcut 6 ders (series-dataframe, veri-okuma, secim-filtreleme, eksik-deger, gruplama, birlestirme) temel veri analizi akisini kapsiyor; ancak senior icin kritik olan SettingWithCopy/Copy-on-Write tuzagi, groupby agg-vs-transform-vs-apply ayrimi, merge kardinalitesi (validate/indicator), yeniden sekillendirme (pivot/melt/MultiIndex), zaman serisi, performans/bellek optimizasyonu ve PyArrow backend tamamen eksik — mevcut hali "veriyi okuyup filtreliyorum" seviyesi, "olceklenir ve dogru" seviyesi degil.

ADD 18-pandas/loc-iloc-settingwithcopy.mdx | loc/iloc Ayrimi ve SettingWithCopy Tuzagi | SettingWithCopyWarning'in NEDENI (view/copy belirsizligi) ve zincirleme indekslemeyi terk edip tek .loc atamasi yapmak, sessiz veri bozulmasini onleyen senior gostergesidir.
ADD 18-pandas/copy-on-write.mdx | Copy-on-Write (pandas 3.0 Varsayilani) | CoW paradigma degisikligi 3.0'da davranisi tamamen degistiriyor; modern pandas yazan senior bunu bilmek zorunda.
ADD 18-pandas/groupby-transform-apply.mdx | GroupBy Derinligi: agg vs transform vs apply | agg (indirgeme), transform (grup-bazli yayma, ayni sekil) ve apply (genel ama yavas) farki — pandas'in en cok yanlis kullanilan araci; mevcut gruplama dersi bu kritik ayrimi vermiyor.
ADD 18-pandas/merge-kardinalite.mdx | Merge Kardinalitesi: validate= ve indicator= | merge'den once 1:1/1:cok/cok:cok dusunmek ve validate ile dogrulamak, cok:cok satir patlamasi kazasini onleyen senior refleksi; mevcut birlestirme dersi semantigi kapsamiyor.
ADD 18-pandas/pivot-melt-tidy.mdx | Tidy Data: pivot, melt, stack, crosstab | Genis↔uzun donusum akiciligi (analiz/gorsellestirme tidy ister) ve pivot_table senior becerisidir.
ADD 18-pandas/multiindex.mdx | MultiIndex (Hiyerarsik Indeks) | xs, swaplevel, droplevel, sort_index ile hiyerarsik indeksi korkmadan yonetmek karmasik ozetlerin temelidir.
ADD 18-pandas/zaman-serisi.mdx | Zaman Serisi: DatetimeIndex, resample, rolling, Timezone | resample vs rolling farki, tz_localize vs tz_convert tuzagi ve sizinti yaratmadan (gelecegi gormeden) ozellik uretme — yanlis pencere = sahte model basarisi.
ADD 18-pandas/veri-temizleme-ileri.mdx | Ileri Veri Temizleme: str accessor, tip donusumu, duplicate | .str vektorel metin temizligi, to_numeric/to_datetime/convert_dtypes ve drop_duplicates; mevcut eksik-deger dersinin otesinde metin/tip katmani.
ADD 18-pandas/eksik-deger-mekanizma.mdx | Eksik Deger Mekanizmasi (MCAR/MAR/MNAR) | Senior eksik degeri korlemesine doldurmaz; doldurmanin onyargi (bias) riski ve mekanizma sorgusu mevcut fillna/dropna dersinde atlanmis kritik katmandir.
ADD 18-pandas/performans-bellek.mdx | Performans ve Bellek Optimizasyonu | iterrows/apply yerine vektorizasyon, kategorik dtype ve downcast ile bellegi yariya indirme, chunksize ile akisli okuma — Pyodide ~2GB tavaninda kritik.
ADD 18-pandas/pyarrow-nullable.mdx | PyArrow Backend ve Nullable Dtypes | dtype_backend='pyarrow', string[pyarrow] ve Int64/boolean nullable tipleri (pandas 2.x/3.0 standardi) bellek ve null-handling icin kritik modern beceri.
ADD 18-pandas/method-chaining.mdx | Method Chaining ve pipe | Ara-degiskensiz, okunur akis (assign/pipe/query) senior'in pandas yazma stilidir ve eval/query ile bellek-verimli ifade kurar.
ADD 18-pandas/polars-tanitim.mdx | Polars Tanitimi: Lazy ve Expression API | 2026'da pandas tek secenek degil; Polars'in lazy evaluation ve sorgu optimizasyonuyla ne zaman ustun oldugunu bilmek modern yetkinliktir (kavram tarayicida, calistirma Pro Mod).

PROJECT 18-pandas/proje-rfm-analizi.mdx | RFM Musteri Segmentasyon Analizi | groupby transform/agg + merge kardinalite + zaman serisi birlestirerek satis verisinden musteri-bazli recency/frequency/monetary metrikleri uretme.
PROJECT 18-pandas/proje-veri-temizleme-pipeline.mdx | Uctan Uca Veri Temizleme Pipeline'i | Eksik deger mekanizmasi + str accessor + tip donusumu + method chaining birlestirerek kirli bir veri setini analiz-hazir hale getirme.
PROJECT 18-pandas/proje-zaman-serisi-rapor.mdx | Satis Zaman Serisi Raporu | DatetimeIndex + resample + rolling + sizinti-onleme birlestirerek 7-gunluk hareketli ortalama ve aylik resample raporu.

## 19-istatistik

KAPSAM: Mevcut 6 ders (olasilik, betimleyici, dagilim-olculeri, dagilimlar, korelasyon, hipotez-testi) iyi bir betimleyici+temel cikarim cekirdegi; ancak senior DS'in cekirdegi olan deney disiplini (power analizi, A/B test metodolojisi, coklu karsilastirma duzeltmesi), cikarimsal arac seti (guven araligi, bootstrap, standart hata), CLT'nin ayri islenmesi, etki buyuklugu ve Bayesci yaklasim tamamen eksik — mevcut hali "p-degeri hesaplayan" seviye, "deney tasarlayan ve dogru yorumlayan" seviye degil.

ADD 19-istatistik/veri-okuryazarligi.mdx | Veri Okuryazarligi: Olcek Turleri ve Ornekleme | Olcek turu (nominal/ordinal/aralik/oran) hangi istatistigin gecerli oldugunu belirler (ordinal'a ortalama hatadir); ornekleme onyargisi (selection/survivorship bias) yanlis sonucun kaynagidir.
ADD 19-istatistik/clt-ornekleme-dagilimi.mdx | Merkezi Limit Teoremi ve Ornekleme Dagilimi | CLT t-test ve guven araliginin ON KOSULU; hipotez testiyle ayni derste sikismasi ezber yaratir, ayri ve once islenmeli.
ADD 19-istatistik/guven-araligi-bootstrap.mdx | Guven Araligi, Standart Hata ve Bootstrap | "%95 guven araligi"nin GERCEK anlami (yanlis yorum tuzaklari) ve dagilim varsayimsiz bootstrap, noktasal tahminin belirsizligini ifade etmenin modern senior aracidir.
ADD 19-istatistik/etki-buyuklugu-guc.mdx | Etki Buyuklugu (Cohen's d) ve Istatistiksel Guc (Power) | A/B testi baslatmadan once n hesaplanir; power analizi olmadan deney tasarlayamayan senior olmaz, p-degeri tek basina yetmez (istatistiksel ≠ pratik anlamlilik).
ADD 19-istatistik/coklu-karsilastirma.mdx | Coklu Karsilastirma Duzeltmesi (Bonferroni/FDR) ve p-hacking | Cok test = sisen yanlis-pozitif orani; Bonferroni/Benjamini-Hochberg ve p-hacking farkindaligi senior etigidir, mevcut korelasyon dersinden dusmus kritik konu.
ADD 19-istatistik/test-secim-haritasi.mdx | Test Secim Haritasi ve Varsayim Kontrolu | Veri turu + grup sayisi + varsayim → hangi test; normallik (Shapiro)/varyans (Levene) kontrolu ve parametrik-olmayan alternatifler (Mann-Whitney/Wilcoxon) mevcut hipotez dersinin otesinde gerekir.
ADD 19-istatistik/anova-kikare.mdx | ANOVA, Post-hoc (Tukey) ve Ki-kare | Coklu grup karsilastirmasi ve kategorik bagimsizlik testi; mevcut hipotez-testi yalnizca t-test'i kapsiyor, cok-gruplu analiz acik.
ADD 19-istatistik/ab-test-metodolojisi.mdx | A/B Test ve Online Deney Metodolojisi | Peeking problemi, sequential testing, novelty effect, guardrail metrikleri ve randomizasyon — ML/DS senior ilanlarinin cekirdegi, mevcut mufredatta hic yok.
ADD 19-istatistik/bayes-cikarim.mdx | Bayesci Cikarim: Prior, Posterior, Credible Interval | 2026'da senior A/B testte Bayesci yaklasimi, posterior'u ve credible interval'i bilmek zorunda; mevcut tamamen frequentist islenmis.
ADD 19-istatistik/nedensellik.mdx | Nedensellik (Causal Inference): Confounder, Simpson Paradoksu, DAG | Korelasyon ≠ nedensellik klisesinin otesinde treatment effect/confounding kontrolu/diff-in-diff sezgisi; senior DS'in en ayirt edici becerisi.
ADD 19-istatistik/cikarimsal-pearson-spearman.mdx | Korelasyon Derinligi: Pearson vs Spearman, Anscombe | Pearson (dogrusal/aykiri-duyarli) vs Spearman (siralı/dayanikli) secimi ve Anscombe dortlusu (once gorsellestir); mevcut korelasyon dersini bu ayrimla derinlestirmek gerekir.

PROJECT 19-istatistik/proje-ab-test-analizi.mdx | Uctan Uca A/B Test Analizi | Power analizi (n planlama) + test secimi + etki buyuklugu + coklu karsilastirma birlestirerek bir deney verisini dogru raporlama.
PROJECT 19-istatistik/proje-bootstrap-simulasyon.mdx | Bootstrap ile Belirsizlik Simulasyonu | CLT + bootstrap + guven araligi birlestirerek bir metrigin guven araligini hem formulle hem yeniden-orneklemeyle hesaplayip karsilastirma.
PROJECT 19-istatistik/proje-cok-degiskenli-analiz.mdx | Cok Degiskenli Korelasyon ve Coklu Test | Korelasyon matrisi + coklu karsilastirma duzeltmesi + Simpson paradoksu kontrolu birlestirerek gercek bir veri setinde sahte korelasyon avi.

## 20-gorsellestirme

KAPSAM: Mevcut 6 ders (matplotlib-temeli, grafik-turleri, alt-grafikler, kutu-dagilim, seaborn-not, eda) temel grafik uretimini kapsiyor; ancak senior icin kritik olan matplotlib OO API (Figure/Axes) ile pyplot-stateful ayrimi, seaborn figure-level vs axes-level derinligi, etkilesimli gorsellestirme (Plotly), grafigin yanILTMAMA disiplini ve sistematik EDA metodolojisi (missingness/leakage/Simpson taramasi) eksik — mevcut hali "grafik ciziyorum" seviye, "yaniltmadan hikaye anlatan ve metodolojik EDA yapan" seviye degil.

ADD 20-gorsellestirme/oo-api-figure-axes.mdx | Matplotlib OO API: Figure/Axes ve pyplot-Stateful Tuzagi | Karmasik, cok-panelli, yayin-kalitesinde grafikler icin OO API kullanmak ve pyplot'un "sihirli durum" tuzagina dusmemek senior gostergesidir.
ADD 20-gorsellestirme/eksen-kontrolu.mdx | Eksen Kontrolu: limit, ticks, log scale, twinx, annotate | Log olcek, ikincil eksen (twinx) ve annotate ile grafigin her bilesenini kontrol etmek; mevcut matplotlib-temeli yalnizca temel etiketlemeyi veriyor.
ADD 20-gorsellestirme/seaborn-figure-axes.mdx | Seaborn Derinligi: Figure-level vs Axes-level, FacetGrid | relplot/displot/catplot (figure-level) vs scatterplot/histplot (axes-level) ayrimi ve hue/FacetGrid ile kirilim; mevcut seaborn-not yalnizca kavramsal tanisma.
ADD 20-gorsellestirme/dagilim-iliski-grafikleri.mdx | Dagilim ve Iliski Grafikleri: kde, ecdf, regplot, pairplot, heatmap | kdeplot/ecdfplot, regplot (guven bandi), pairplot (scatter matris) ve korelasyon heatmap'i — istatistiksel gorsellestirmenin senior arac seti.
ADD 20-gorsellestirme/yaniltmayan-grafik.mdx | Yaniltmayan Grafik: Eksen Sifiri, Renk, Algi | Senior gorsellestirmeyi yaniltmadan yapar; eksen sifiri/renk secimi/cherry-picking tuzaklari ve erisilebilir renk paletleri etik bir senior becerisidir.
ADD 20-gorsellestirme/plotly-etkilesimli.mdx | Plotly ile Etkilesimli Gorsellestirme | Kesif/dashboard/sunumda hover/zoom/filtre deger katar; Plotly Express (hizli) vs graph_objects (tam kontrol) farki modern bir beceridir (HTML cikti tarayicida).
ADD 20-gorsellestirme/eda-metodolojisi.mdx | Sistematik EDA Metodolojisi | EDA bir grafik koleksiyonu degil disiplinli sira (yapi→tek degisken→cift degisken→missingness mekanizmasi→aykiri→leakage taramasi→Simpson); mevcut eda dersi "ilk bakis" seviyesinde, metodoloji eksik.
ADD 20-gorsellestirme/aykiri-deger-tespiti.mdx | Aykiri Deger Tespiti: IQR Citleri, Robust z-skor | "Aykiri ≠ silinecek" disiplini ve IQR/robust z-skor ile tespit; mevcut kutu-dagilim box plot'u gosteriyor ama tespit metodolojisini vermiyor.

PROJECT 20-gorsellestirme/proje-eda-paneli.mdx | Uctan Uca EDA Paneli ve Rapor | EDA metodolojisi + seaborn cok-degiskenli + OO API cok-panelli figur birlestirerek ham bir veri setine metodolojik EDA + bulgu anlatisi.
PROJECT 20-gorsellestirme/proje-yayin-figuru.mdx | Yayin-Kalitesinde Cok-Panelli Figur | OO API (Figure/Axes/GridSpec) + eksen kontrolu + annotate + yaniltmama ilkeleri birlestirerek tek bakista anlasilir bir ozet figur.
PROJECT 20-gorsellestirme/proje-etkilesimli-dashboard.mdx | Etkilesimli Zaman Serisi Dashboard'u | Plotly + zaman serisi + yaniltmama birlestirerek zoom'lanabilir, hover'li bir sunum grafigi.

---

Dosya yollari (referans): mevcut dersler `/Users/armert/Desktop/PythonOgretici/src/content/docs/{16-sql,17-numpy,18-pandas,19-istatistik,20-gorsellestirme}/`; karsilastirma kaynaklari `/Users/armert/Desktop/PythonOgretici/docs/superpowers/specs/curriculum-research-raw.md` (satir 691-1173 veri-bilimi+veritabani domainleri, 1581-1590 sayisal stdlib) ve `/Users/armert/Desktop/PythonOgretici/docs/superpowers/specs/curriculum-critique.md` (satir 342-411 senior bosluklari).

Dersler ~88-164 satır, tek konuya odaklı, sezgisel seviyede. Her ders bir mikro-konu kapsıyor. Bu yapı net: dersler atomik. Şimdi mevcut kapsamı referansla karşılaştırıp eksikleri çıkaracağım yeterli veriye sahibim.

Analizimi yapıyorum. Mevcut 22 ders, raw research'teki ~14 büyük modülün (her biri 8-10 alt konu içeren) sadece sezgisel/giriş katmanını kapsıyor. Senior-completeness için belirgin boşluklar var.

## 21-ml-temelleri

KAPSAM: Mevcut 5 ders (ml-nedir, veri-hazirlama, encoding-scaling, pipeline, ilk-model) ML'in temel akışını kapsıyor ama leakage türleri, baseline disiplini, eksik veri (imputation), aykırı değer ve feature engineering derinliği eksik.

ADD 21-ml-temelleri/baseline-ve-cerceveleme.mdx | ML Problemini Çerçeveleme ve Baseline | Senior model kurmadan önce "bu ML problemi mi, hangi metrik iş hedefini temsil eder" sorar; DummyClassifier/mean predictor baseline olmadan model değerlendirilemez.
ADD 21-ml-temelleri/leakage-turleri.mdx | Veri Sızıntısı Türleri (Target/Temporal/Group) | Leakage senior/junior'ı ayıran 1 numaralı konu; train-test contamination, target leakage, temporal ve group leakage'ı tanımak %98→%33 doğruluk düşüşünü önler.
ADD 21-ml-temelleri/time-group-split.mdx | Zaman ve Grup Bilinçli Bölme | Zaman serisinde random fold YASAK ve aynı kullanıcının train+test'te olması sızıntıdır; time-aware/group-aware split senior refleksidir.
ADD 21-ml-temelleri/eksik-veri-imputation.mdx | Eksik Veri ve Imputation Stratejileri | MCAR/MAR/MNAR ayrımı ve SimpleImputer/KNNImputer/IterativeImputer'ı fold içinde uygulamak; eksik veriyi yanlış doldurmak modeli sessizce bozar.
ADD 21-ml-temelleri/aykiri-deger.mdx | Aykırı Değer Tespiti ve Ele Alış | IQR/z-score/Isolation Forest ile outlier tespiti; senior aykırı değeri körü körüne silmez, etkisini ve uygun ölçekleyiciyi (RobustScaler) bilir.
ADD 21-ml-temelleri/feature-engineering-ileri.mdx | İleri Feature Engineering | Target/mean encoding leakage riski, cyclical (sin/cos) tarih feature'ları, binning, polynomial ve high-cardinality sorunu; modeli model değil feature kazandırır.
ADD 21-ml-temelleri/feature-selection.mdx | Özellik Seçimi | Filter (mutual information), wrapper (RFE), embedded (L1/ağaç importance) ve multicollinearity/VIF; gereksiz feature overfit yaratır, senior bilgi katanı seçer.
ADD 21-ml-temelleri/dengesiz-veri.mdx | Dengesiz Veri: SMOTE, Class Weight, Threshold | imbalanced-learn SMOTE/ADASYN'i SADECE train fold'una pipeline içinde uygulamak vs class_weight vs threshold tuning; üç yolu karşılaştırmak senior kararıdır.

PROJECT 21-ml-temelleri/proje-leakage-free-pipeline.mdx | Sızıntısız Uçtan Uca Pipeline | split + imputation + encoding + scaling + SMOTE'u tek ColumnTransformer/Pipeline içinde birleştirip baseline ile kıyaslama.

## 22-ml-algoritmalar

KAPSAM: Mevcut 5 ders (regresyon, siniflandirma, model-degerlendirme, cross-validation, kumeleme) algoritma giriş seviyesini kapsıyor ama ensemble/boosting, hiperparametre optimizasyonu, kalibrasyon, bias-variance ve regresyon metrikleri eksik.

ADD 22-ml-algoritmalar/ensemble-boosting.mdx | Ensemble: Random Forest, Gradient Boosting, XGBoost | Tablosal veride XGBoost/LightGBM/CatBoost hâlâ deep learning'i yener; bagging/boosting farkı ve temel hiperparametreler senior'ın model seçim refleksidir.
ADD 22-ml-algoritmalar/dogrusal-modeller-regularization.mdx | Düzenlileştirme: Ridge, Lasso, ElasticNet | L1/L2'nin geometrik sezgisi ve neden L1 sparse yapar; regularization overfitting'in ana kontrol kolu, katsayıya etkisini bilmeden model ayarlanamaz.
ADD 22-ml-algoritmalar/svm-naive-bayes.mdx | SVM ve Naive Bayes | Margin/kernel trick (RBF vs lineer) ve Naive Bayes'in bağımsızlık varsayımı; her algoritmanın varsayım/güçlü-zayıf yanını bilmek model seçimini şanstan kurtarır.
ADD 22-ml-algoritmalar/hiperparametre-optimizasyon.mdx | Hiperparametre Optimizasyonu | GridSearchCV/RandomizedSearchCV ve Optuna ile akıllı arama, nested CV ile iyimser yanlılığı kaldırmak; tek split'e güvenmek junior işidir.
ADD 22-ml-algoritmalar/regresyon-metrikleri.mdx | Regresyon Metrikleri Derinliği | MAE/MSE/RMSE/R²/MAPE'nin hangisinin ne zaman yanılttığı; senior metriği hata dağılımına ve iş bağlamına göre seçer.
ADD 22-ml-algoritmalar/kalibrasyon-threshold.mdx | Olasılık Kalibrasyonu ve Eşik Ayarı | Platt/isotonic kalibrasyon, reliability diagram ve 0.5'in sihirli olmadığı; predict_proba + iş kuralına göre threshold seçmek kursların atladığı kritik beceridir.
ADD 22-ml-algoritmalar/roc-pr-egrileri.mdx | ROC-AUC vs PR-AUC ve Maliyet Matrisi | Accuracy paradoksu, dengesiz veride neden PR-AUC, confusion matrix'i parayla okumak; metriği iş maliyetine bağlamak senior/junior ayrımının kalbi.
ADD 22-ml-algoritmalar/bias-variance.mdx | Bias-Variance ve Overfitting Teşhisi | Learning/validation curve okuması ve "overfit, hangi yöne çekerim" pusulası; bias-variance ezber değil pratik iyileştirme aracıdır.
ADD 22-ml-algoritmalar/model-yorumlanabilirlik.mdx | Model Yorumlanabilirliği: Permutation Importance ve SHAP | Permutation importance ve SHAP ile "model neden bu tahmini yaptı"; üretimde regülasyon/güven için açıklanabilirlik senior beklentisidir.
ADD 22-ml-algoritmalar/boyut-indirgeme.mdx | Boyut İndirgeme: PCA, t-SNE, UMAP | PCA açıklanan varyans, t-SNE/UMAP görselleştirme tuzakları ve DBSCAN/hiyerarşik kümeleme; etiketsiz veride yapı bulmanın senior araçları.

PROJECT 22-ml-algoritmalar/proje-model-secim-yarismasi.mdx | Model Seçim Turnuvası | Baseline + lineer + RF + XGBoost'u nested CV ile kıyaslayıp kalibrasyon ve SHAP ile en iyi modeli gerekçeli seçme.

## 23-derin-ogrenme

KAPSAM: Mevcut 4 ders (sinir-agi-sezgisi, pytorch-tanitim, cv-tanitim, klasik-nlp) DL'e sezgisel giriş sağlıyor ama eğitim döngüsü mekaniği, transfer learning, transformer/attention sezgisi ve Hugging Face ekosistemi eksik.

ADD 23-derin-ogrenme/egitim-dongusu.mdx | Eğitim Döngüsü: Loss, Backprop, Optimizer | forward→loss→backward→optimizer.step→zero_grad iskeleti, SGD vs Adam ve learning rate'in neden en kritik hiperparametre olduğu; senior sinir ağını kara kutu çalıştırmaz.
ADD 23-derin-ogrenme/dataset-dataloader.mdx | Dataset, DataLoader ve Batch | Kendi veri setini sarmak, batch/shuffle ve GPU'ya taşıma (.to(device)); gerçek eğitimin veri besleme omurgası ve neden tarayıcıda eğitilemez.
ADD 23-derin-ogrenme/regularization-deep.mdx | Derin Ağda Overfitting Kontrolü | Dropout, batch norm, weight decay ve early stopping; derin modeller kolayca ezberler, senior bu kontrolleri ne zaman kullanacağını bilir.
ADD 23-derin-ogrenme/transfer-learning.mdx | Transfer Learning ve Fine-Tuning | Pretrained model + feature extraction vs full fine-tune ve görüntü augmentation; sıfırdan eğitmek yerine transfer learning az veriyle üretim modeli çıkarmanın anahtarıdır.
ADD 23-derin-ogrenme/cnn-mimari.mdx | CNN Mimarisi ve Görsel Görevler | Konvolüsyon/pooling/parametre paylaşımı, ResNet sezgisi ve sınıflandırma/tespit/segmentasyon haritası; CNN'in neden görüntüde işe yaradığını bilmek temeldir.
ADD 23-derin-ogrenme/transformer-attention.mdx | Attention ve Transformer Mimarisi | Self-attention sezgisi, RNN/LSTM'in neden aşıldığı, BERT (encoder) vs GPT (decoder) farkı; transformer sezgisi olmadan LLM/RAG mühendisliği yapılamaz.
ADD 23-derin-ogrenme/word-embeddings.mdx | Word Embedding ve Anlamsal Yakınlık | Word2Vec/GloVe sezgisi ve anlamsal yakınlık; embedding kavramı LLM/RAG'in köprüsü ve klasik NLP ile modern arasındaki geçiş.
ADD 23-derin-ogrenme/huggingface-tanitim.mdx | Hugging Face Ekosistemi | tokenizer/pipeline/model hub ile hazır transformer kullanımı; senior modern NLP görevlerini sıfırdan değil pretrained modellerle çözer.

PROJECT 23-derin-ogrenme/proje-metin-siniflandirma.mdx | Klasik vs Modern Metin Sınıflandırma | TF-IDF baseline + embedding tabanlı yaklaşımı kıyaslayıp "baseline kurmadan transformer'a koşma" disiplinini gösterme.

## 24-llm-rag

KAPSAM: Mevcut 4 ders (llm-nedir, embedding, rag-kavram, prompt-degerlendirme) RAG temelini kapsıyor ama chunking, hybrid search/reranking, fine-tuning vs RAG kararı, agent/tool-use ve LLMOps (token/cost/quality) eksik.

ADD 24-llm-rag/chunking-stratejileri.mdx | Chunking Stratejileri | Sabit/overlap/semantic chunking ve "RAG burada sessizce çöker"; yanlış chunking retrieval'ı bozar, senior darboğazın retrieval olduğunu bilir.
ADD 24-llm-rag/hybrid-search-reranking.mdx | Hibrit Arama ve Reranking | Dense + sparse/BM25 birleşimi ve reranking; gerçek darboğaz retrieval, reranking 2026'nın en yüksek ROI'li ve en aranan becerisidir.
ADD 24-llm-rag/rag-degerlendirme-derin.mdx | RAG Değerlendirme Pipeline'ı | Faithfulness, context precision/recall ve LLM-as-judge ile ölçülebilir eval; ölçemeyen senior hallüsinasyonlu sistem teslim eder.
ADD 24-llm-rag/halüsinasyon.mdx | Halüsinasyon: Neden Olur, Nasıl Azaltılır | Halüsinasyonun kaynağı ve grounding/citation/guardrail ile azaltma; LLM'i sihir değil kısıtlı bir bileşen olarak görmek senior bakışıdır.
ADD 24-llm-rag/fine-tuning-vs-rag.mdx | Fine-tuning vs RAG vs Prompt | Maliyet/güncellik/kontrol ekseninde hangisi ne zaman; senior her sorunu fine-tuning'le çözmez, doğru aracı seçer.
ADD 24-llm-rag/agent-tool-use.mdx | Agent ve Tool-Use Sezgisi | Function calling/tool-use mimarisi ve üretim agent risklerinin sezgisi; 2026 LLM uygulamalarının çoğu agentic, bu sezgi çekirdek beklenti.
ADD 24-llm-rag/yapilandirilmis-cikti.mdx | Yapılandırılmış Çıktı ve Şema Zorlama | JSON mode/schema-constrained çıktı ve Pydantic ile doğrulama; LLM çıktısını sisteme güvenle bağlamak üretim için zorunludur.
ADD 24-llm-rag/llmops-gozlemlenebilirlik.mdx | LLMOps: Token, Maliyet, Latency, Kalite İzleme | Prompt versiyonlama ve token/cost/latency/quality izleme; klasik MLOps LLM'i kapsamaz, senior LLM sistemini gözlemlenebilir kılar.
ADD 24-llm-rag/vektor-db.mdx | Vektör Veritabanları | Cosine/dot/euclidean metrikleri, ANN/HNSW indeksleme sezgisi ve Chroma/pgvector kavramı; in-memory cosine ölçeklenmediğinde vektör DB'ye geçiş senior kararıdır.

PROJECT 24-llm-rag/proje-uretim-rag.mdx | Değerlendirilebilir Üretim RAG'i | chunking + hybrid search + reranking + faithfulness eval'i tek mini sistemde birleştirme.

## 25-mlops

KAPSAM: Mevcut 4 ders (mlops-kavram, model-kaydetme, deployment, monitoring-drift) MLOps'a kavramsal giriş yapıyor ama training-serving skew, feature store, CI/CD for models, retraining döngüsü, ONNX/quantization ve model card eksik.

ADD 25-mlops/training-serving-skew.mdx | Training-Serving Skew | Eğitimdeki feature dönüşümünün servise bire bir taşınması ve aynı Pipeline'ın serving'e gitmesi; skew sessiz ama en sinsi üretim hatasıdır.
ADD 25-mlops/serileştirme-onnx.mdx | Model Serileştirme: pickle Tuzakları ve ONNX | joblib/pickle güvenlik/versiyon tuzakları ve ONNX ile taşınabilirlik; senior modeli güvenli ve sürüm-uyumlu paketler.
ADD 25-mlops/batch-vs-online.mdx | Batch vs Online Inference | Gecikme/maliyet/ölçek ekseninde batch vs real-time kararı; senior serving mimarisini iş kısıtlarıyla seçer.
ADD 25-mlops/feature-store.mdx | Feature Store ve Offline/Online Tutarlılık | Training/serving'de aynı feature ve offline/online tutarlılık; ekip ölçeğinde ML'in omurga kavramı, skew'i yapısal engeller.
ADD 25-mlops/veri-versiyonlama-dvc.mdx | Veri Versiyonlama (DVC) ve Reproducibility | "Hangi veri+kod+parametre bu modeli üretti" sorusunu cevaplamak; seed/ortam/veri hash'i olmadan reproducibility imkânsızdır.
ADD 25-mlops/ci-cd-for-models.mdx | ML için CI/CD | Model testleri, otomatik eğitim/deploy ve veri/şema doğrulama (great_expectations sezgisi); model kodu da test edilmeli, manuel deploy senior işi değildir.
ADD 25-mlops/retraining-pipeline.mdx | Yeniden Eğitim Döngüsü ve Rollback | Zaman vs drift/performans tabanlı retraining tetikleyicileri ve rollback stratejisi; izleme + retraining döngüsü olmadan model sessizce kötüleşir.
ADD 25-mlops/canary-shadow-ab.mdx | Güvenli Model Çıkışı: Canary, Shadow, A/B | Shadow/canary deployment ve A/B testi ile riskli model çıkışını güvenli yapma; senior modeli tüm trafiğe bir anda açmaz.
ADD 25-mlops/model-card-yonetisim.mdx | Model Card ve Yönetişim | Model card ile sınırlar/etik/kullanım amacı dokümantasyonu ve slice bazlı fairness sinyalleri; üretim modeli sorumluluk ve şeffaflık gerektirir.
ADD 25-mlops/olcekli-veri.mdx | Ölçekli Veri ve Dağıtık ML | Polars/Dask out-of-core ve Spark/MLlib sezgisi, "ne zaman dağıtık gerçekten gerekli"; pandas tek makineye sığmadığında senior doğru araca geçer.

PROJECT 25-mlops/proje-uctan-uca-mlops.mdx | Uçtan Uca MLOps Hattı | MLflow takip + model registry + FastAPI serving + drift monitoring + retraining tetikleyicisini tek hatta birleştirme.

İlgili dosya yolları:
- Mevcut dersler: /Users/armert/Desktop/PythonOgretici/src/content/docs/{21-ml-temelleri,22-ml-algoritmalar,23-derin-ogrenme,24-llm-rag,25-mlops}/
- Referanslar: /Users/armert/Desktop/PythonOgretici/docs/superpowers/specs/curriculum-research-raw.md (satır 1617-1826 ML/MLOps domain'i) ve /Users/armert/Desktop/PythonOgretici/docs/superpowers/specs/curriculum-critique.md (satır 336-439 ML/MLOps adversarial değerlendirme)

I have enough from the critique file for this domain (the relevant sections are well covered in lines 28-31, 81-87, 247-251, 320-328). I have all the information needed. Let me compose the analysis.

Based on my comparison of existing lessons against the reference research (lines 2108-2274 covering Software Engineering Practices, plus the CI/CD, observability, packaging, concurrency, and critique sections), here is the gap analysis.

## 26-test

KAPSAM: Mevcut 4 ders (test-nedir, pytest-temeli, fixtures-mock, tdd) temelleri kapsiyor ama referansin "Test Disiplini I/II/III" derinligini ve en kritik junior hatalarini kacirmis; mocking dogrulugu, fixture scope, coverage gercekleri ve property-based testing eksik.

ADD 26-test/patch-nereye.mdx | patch'i dogru yere uygulama (where it is used, not where defined) | Mocking'in 1 numarali junior hatasi; yanlis hedefe patch mock'u sessizce etkisiz birakir ve testi yalanci yesil yapar.
ADD 26-test/fake-vs-mock.mdx | Fakes vs Mocks vs Stubs ayrimi ve in-memory fake repo tercihi | Asiri-mocklama anti-pattern'i; senior implementasyon detayina baglanmayi reddedip gercek davranisli fake'i ne zaman sececegini bilmeli.
ADD 26-test/fixture-scope.mdx | Fixture scope (function/class/module/session) ve autouse | Yanlis scope test sizintisi veya gereksiz yavaslik uretir; maliyet-izolasyon dengesi senior karari.
ADD 26-test/parametrize.mdx | @pytest.mark.parametrize, ids, indirect parametrization | Copy-paste test yerine veri-tabanli test senior standardi; mevcut derslerde hic yok.
ADD 26-test/coverage-yalanlari.mdx | coverage.py/pytest-cov, line vs branch coverage, %100'un yalanlari, CI gate | tdd.mdx "coverage yalanlari"na deginiyor ama branch coverage ve gate olarak esik kullanimi ayri ders gerektirir.
ADD 26-test/property-based.mdx | hypothesis ile property-based testing, @given, strategies, shrinking | Ornek-tabanli testin otesinde "ozellik" dogrulama; seniorun test olgunlugunun zirvesi, hiicbir mevcut derste yok.
ADD 26-test/marker-secim.mdx | Marker'lar (skip/skipif/xfail), -k/-m ile test secimi, test izolasyonu | Buyuk test suite yonetimi ve flaky test isaretleme; pratik senior beceri, mevcut kapsamda yok.
ADD 26-test/test-smells.mdx | Test kokulari: kirilgan, yavas, sirali-bagimli test; AAA deseni | Senior PR review dili; kotu test bakim borcudur, test yazmayi degil iyi test yazmayi ogretir.
ADD 26-test/exception-float-test.mdx | pytest.raises ile exception testi, pytest.approx ile float karsilastirma | Beklenen-hata ve sayisal test idiyomlari; assert introspection ile birlikte temel ama mevcut derslerde belirsiz.
PROJECT 26-test/proje-test-edilebilir-tasarim.mdx | Test edilemeyen kodu DI ile test edilebilir hale getirme | fake-vs-mock + patch-nereye + fixture'lari birlestirir; "test yazilamiyorsa tasarim kotudur" tezini uygulamali gosterir.
PROJECT 26-test/proje-tdd-kata.mdx | TDD ile bir kata (orn. string calculator / bowling) | tdd + parametrize + property-based'i Red-Green-Refactor ritminde birlestiren modul-sonu mini proje.

## 27-git

KAPSAM: Mevcut 4 ders (git-nedir, temel-akis, branch-merge, github-pr) "add/commit/push/PR" duzeyinde kaliyor; referansin senior is akisi (rebase, kurtarma, bisect, commit disiplini, CI entegrasyonu) tamamen eksik.

ADD 27-git/zihinsel-model.mdx | Git zihinsel modeli: commit=snapshot+parent, branch=pointer, HEAD, index | git-nedir yuzeysel; staging area felsefesi ve nesne modeli kavranmadan rebase/reset ezbere kalir.
ADD 27-git/interactive-rebase.mdx | Interactive rebase: squash, fixup, reword, reorder, drop | PR oncesi tarih temizleme senior reflexi; mevcut hicbir derste yok, takim Git hijyeninin merkezi.
ADD 27-git/merge-vs-rebase.mdx | merge vs rebase, golden rule (paylasilan dali rebase etme), lineer tarih | branch-merge sadece merge/conflict; rebase karari ve altin kural ayri ders gerektirir.
ADD 27-git/kurtarma-reflog-reset.mdx | git reflog, reset (soft/mixed/hard), revert, restore, cherry-pick | "Kayip commit'i reflog ile buldum" senior reflexi; en cok korku veren ve en cok kurtarici Git becerisi.
ADD 27-git/bisect.mdx | git bisect ile regresyon avi (hangi commit bozdu) | Otomatik ikili arama ile bug'i getiren commit'i bulma; debugging ile kesisen guclu senior arac, hic yok.
ADD 27-git/commit-disiplini.mdx | Atomik commit, Conventional Commits, iyi mesaj yazimi, git add -p (hunk staging) | Anlamli tarih uretme; commit mesaji ve hunk-level staging takim olceginde kritik, mevcut derslerde yok.
ADD 27-git/branch-stratejileri.mdx | Trunk-based vs Git Flow vs GitHub Flow, ne zaman hangisi | Takim olcek karari; branch-merge mekanigi var ama strateji secimi yok.
ADD 27-git/conflict-ileri.mdx | Conflict cozme derinligi: ours/theirs, rerere, mergetool | branch-merge conflict'e degiyor ama rerere/mergetool ve buyuk conflict yonetimi senior seviyesi eksik.
ADD 27-git/stash-worktree.mdx | git stash, worktree, sparse-checkout pratikleri | Baglam degistirme ve paralel calisma araclari; gunluk senior is akisinin parcasi, mevcut kapsamda yok.
ADD 27-git/git-ci.mdx | Branch protection, required checks, GitHub Actions tetikleyicileri (on: push/pull_request) | github-pr PR akisini gosteriyor ama CI gate ve Git-CI baglantisi eksik; senior PR'i otomatik kapilarla korur.
PROJECT 27-git/proje-pr-temizleme.mdx | Dagilmis WIP commit'leri temiz, atomik bir PR'a donusturme | interactive-rebase + commit-disiplini + self-review'i birlestiren uygulamali senario.
PROJECT 27-git/proje-bug-avi.mdx | Tarihte gizli bir regresyonu bisect + reflog ile bulup duzeltme | bisect + kurtarma + commit disiplinini gercek bir hata-avi senaryosunda birlestirir.

## 28-tooling

KAPSAM: Mevcut 4 ders (proje-yapisi, uv-ruff, mypy-tip, paketleme-yayinlama) modern toolchain'i iyi kapsiyor; bosluklar CI/CD pipeline, supply-chain guvenligi, venv kavrami, semver/deprecation ve gradual typing stratejisinde.

ADD 28-tooling/venv-izolasyon.mdx | Sanal ortam (venv) kavrami ve neden izolasyon sart, reproducibility | uv kullaniliyor ama altindaki venv/izolasyon kavrami acik degil; "bende calisiyordu" sorununun kokunu ogretir.
ADD 28-tooling/ci-cd-github-actions.mdx | GitHub Actions: workflow/job/step, matrix build, cache, lint+mypy+test gate | paketleme-yayinlama pre-commit'e deginiyor ama CI pipeline (her commit'te otomatik test/lint/type kapisi) yok; senior kalite kapilarinin merkezi.
ADD 28-tooling/supply-chain.mdx | Bagimlilik guvenligi: pip-audit/Safety (SCA), Bandit (SAST), lockfile+hash, Dependabot/Renovate | Supply-chain saldirilari (typosquatting, dependency confusion) ve CVE yanit; modern senior sorumlulugu, mevcut derslerde yok.
ADD 28-tooling/gradual-typing.mdx | type:ignore disiplini, Any kacis kapilari, mypy strict'e kademeli gecis | mypy-tip statik kontrolu gosteriyor ama mevcut koda strict typing'i kademeli getirme stratejisi gercek-dunya becerisi, eksik.
ADD 28-tooling/semver-deprecation.mdx | Semantic Versioning, single source of truth, CHANGELOG, deprecation politikasi, geriye uyumluluk | paketleme-yayinlama "build+publish" odakli; surum/uyumluluk yonetimi (kutuphane bakimi) ayri senior konusu.
ADD 28-tooling/trusted-publishing.mdx | Trusted Publishing (OIDC) ile GitHub Actions'tan parolasiz PyPI yayini, API token guvenligi | Modern keysiz yayin standardi; paketleme dersinde token guvenligi/OIDC akisi belirsiz.
ADD 28-tooling/editor-tutarlilik.mdx | .editorconfig, pre-commit framework derinligi, takim geneli tutarli ayar | pre-commit adi geciyor ama framework olarak (CI ile ayni kapilar) ve editor tutarliligi ayri pratik gerektirir.
ADD 28-tooling/dependency-yonetimi.mdx | dependency vs dev-dependency, surum sabitleme, uv lock/sync reproducibility, namespace/editable install | uv-ruff araci gosteriyor ama bagimlilik gruplama ve lockfile reproducibility disiplini ayri ders degerinde.
PROJECT 28-tooling/proje-sifirdan-repo.mdx | Sifirdan uv+ruff+mypy+pre-commit+CI ile production-ready repo iskeleti | proje-yapisi + uv-ruff + mypy + ci-cd'yi tek "dakikalar icinde reprodusible kurulum" projesinde birlestirir.
PROJECT 28-tooling/proje-kutuphane-yayinla.mdx | Kucuk bir kutuphaneyi TestPyPI/PyPI'a OIDC ile yayinlama | paketleme + semver + trusted-publishing + CI'yi gercek bir yayin akisinda birlestirir.

## 29-temiz-kod

KAPSAM: Mevcut 4 ders (temiz-kod, solid, tasarim-desenleri, mimari) cekirdek tasarim konularini kapsiyor; bosluklar kod kokulari katalogu, guvenli refactoring teknikleri, abstraction/coupling karari, ileri mimari desenler (UoW/message bus/CQRS) ve "ne zaman kullanmamali" yargi modulunde.

ADD 29-temiz-kod/kod-kokulari.mdx | Code smells katalogu: uzun fonksiyon, primitive obsession, feature envy, shotgun surgery | temiz-kod ilkeleri var ama kotu kodu TESHIS etme dili (smell adlari) ayri; senior PR review'un ortak sozlugu.
ADD 29-temiz-kod/refactoring-teknikleri.mdx | Guvenli refactoring: test kalkani altinda extract function/method, introduce parameter object, kucuk adimlar | "Refactoring" baslikta gecse de teknik katalog ve test-kalkani disiplini ayri uygulamali ders gerektirir.
ADD 29-temiz-kod/coupling-abstraction.mdx | On Coupling and Abstractions: dusuk coupling icin soyutlama secimi, premature abstraction, YAGNI/DRY dengesi | DRY'in yanlis kullanimi ve erken soyutlama maliyeti; Architecture Patterns'in temel dersi, mevcut derslerde belirsiz.
ADD 29-temiz-kod/repository-service.mdx | Repository ve Service Layer desenleri, in-memory fake repo ile test | mimari DI/katman seziyor ama repository (kalicilik soyutlamasi) ve use-case service layer ayri desenler; test edilebilirligin omurgasi.
ADD 29-temiz-kod/unit-of-work.mdx | Unit of Work: transaction sinirinin atomik soyutlamasi, aggregate ve tutarlilik sinirlari | Islem siniri yonetimi ve optimistic locking; ORM/DB ile calisan senior icin kritik, mevcut mimari dersinde yok.
ADD 29-temiz-kod/message-bus-cqrs.mdx | Message bus, events vs commands, handler kaydi, CQRS okuma/yazma ayrimi | Olay-guidumlu mimari ve okuma/yazma model ayrimi; buyuyebilir sistemlerin desenleri, mevcut kapsamda yok.
ADD 29-temiz-kod/ports-adapters.mdx | Hexagonal / ports & adapters, dependency injection, composition root | mimari DI'ye degiyor ama hexagonal sinir ve bootstrapping/composition root ayri ders; gevsek bagli mimarinin cercevesi.
ADD 29-temiz-kod/pythonic-desenler.mdx | Pythonic alternatifler: Singleton yerine modul, Strategy yerine fonksiyon, Protocol ile Strategy, registry/entry_points | tasarim-desenleri GoF'u veriyor ama "Python'da bunun yerine ne var" yargisi ayri; cargo-cult desen kullanimina panzehir.
ADD 29-temiz-kod/ne-zaman-kullanmamali.mdx | Muhendislik yargisi: metaclass/descriptor/decorator over-engineering, Pythonic > clever, "yapabilirim != yapmaliyim" | Referansin vurguladigi, mevcut mufredatta TAMAMEN kayip senior-staff ayiracı; "nasil"in otesinde "yapmali miyim" katmani.
PROJECT 29-temiz-kod/proje-legacy-refactor.mdx | Karisik bir "tanrı sinifi" kodu katmanli, test edilebilir mimariye refactor etme | kod-kokulari + refactoring-teknikleri + repository-service + solid'i tek legacy-kurtarma projesinde birlestirir.
PROJECT 29-temiz-kod/proje-domain-modelleme.mdx | Bir is alanini (orn. siparis/allocation) domain model + repository + service ile kurma | mimari + repository-service + unit-of-work + value object/entity'yi Architecture Patterns tarzinda birlestiren mini proje.

## 30-debugging

KAPSAM: Mevcut 4 ders (debug-yontemleri, pdb, logging-ileri, profiling) temel debug/log/profil zincirini kapsiyor; bosluklar sistematik metodoloji derinligi, exception hijyeni, post-mortem/conditional pdb, gozlemlenebilirlik (metrics/trace), bellek profili ve minimal-repro disiplininde.

ADD 30-debugging/sistematik-metodoloji.mdx | Hipotez-tabanli debug: tekrar uret, izole et, hipotez kur, dogrula; minimal repro | debug-yontemleri print/bisection veriyor ama "calismiyor demem, hipotez kurarim" metodolojisi ve minimal repro uretme ayri senior disiplini.
ADD 30-debugging/exception-hijyeni.mdx | Dar except, exception chaining (raise from), traceback okuma, exception groups (except*) | Hatayi dogru yakalama ve zincirleme; en sik junior hatasi (bare except), mevcut derslerde yok.
ADD 30-debugging/pdb-ileri.mdx | Post-mortem (pdb.pm), conditional breakpoint, IDE debugger (watch/call stack/exception breakpoint) | pdb temel breakpoint/adim veriyor ama post-mortem ve kosullu breakpoint senior pratikleri; uretim-sonrasi inceleme icin sart.
ADD 30-debugging/structured-logging.mdx | Yapilandirilmis (JSON) logging, correlation/request ID, structlog, PII/secret maskeleme | logging-ileri seviyeleri veriyor ama structured log + korelasyon ID + hassas veri maskeleme uretim gercekligi, eksik.
ADD 30-debugging/observability.mdx | Gozlemlenebilirligin uc ayagi: log/metric/trace, golden signals, OpenTelemetry/Sentry kavramsal giris | "neden yavas/neden patladi"yi log+metrik+trace ile cevaplama; modern senior temel becerisi, mevcut kapsamda yok.
ADD 30-debugging/bellek-profili.mdx | tracemalloc, memory_profiler, bellek sizinti avi, weakref ile cache sizintisi cozumu | profiling CPU/timeit odakli; bellek profili ve sizinti debug'i ayri kritik konu, mevcut derste yok.
ADD 30-debugging/ornekleme-profiler.mdx | py-spy (uretimde, kod degistirmeden), scalene (CPU+bellek), snakeviz gorsellestirme, line_profiler | profiling cProfile'i veriyor ama ornekleme-tabanli production profiler'lari (py-spy) ayri; canli sistemi yavaslatmadan profilleme senior reflexi.
ADD 30-debugging/lru-cache-optimizasyon.mdx | functools.lru_cache/cache, memoization, cache invalidation, dogru veri yapisi secimi (list vs set vs deque) | profiling darbogazi buluyor ama COZUM tarafini (cache, veri yapisi) ayri ders ele almali; "olc sonra duzelt"in ikinci yarisi.
ADD 30-debugging/warnings-deprecation.mdx | warnings modulu, deprecation yonetimi, assert vs exception, defensive programming dengesi | warnings ve assert/exception karari mevcut derslerde yok; kademeli API degisimi ve savunmaci programlama dengesi senior konusu.
PROJECT 30-debugging/proje-uretim-incident.mdx | Bir uretim hatasini log+trace+metric ile teshis edip regresyon testine cevirme | sistematik-metodoloji + observability + structured-logging + minimal-repro'yu gercek bir incident senaryosunda birlestirir.
PROJECT 30-debugging/proje-darbogaz-optimize.mdx | Yavas bir programi profilleyip (olcerek) optimize etme ve once/sonra olcum | profiling + ornekleme-profiler + bellek-profili + lru-cache'i "once olc sonra optimize" disiplininde birlestiren mini proje.

İlgili kaynak dosyalar (mutlak yol): mevcut dersler /Users/armert/Desktop/PythonOgretici/src/content/docs/{26-test,27-git,28-tooling,29-temiz-kod,30-debugging}/ · referans /Users/armert/Desktop/PythonOgretici/docs/superpowers/specs/curriculum-research-raw.md (satir 2108-2274 SE Practices; 115-205 CI/CD+observability+packaging; 207-271 concurrency) · /Users/armert/Desktop/PythonOgretici/docs/superpowers/specs/curriculum-critique.md (satir 28-31, 81-87, 247-251, 320-328).

Tüm verileri topladım. Mevcut 12 ders ile ham araştırmanın 16+ alt modülünü ve critique boşluklarını karşılaştırdım. Eksik konuları belirledim.

## 31-eszamanlilik

KAPSAM: 3 mevcut ders (concurrency-nedir, gil, ne-zaman) sadece kavramsal giriş veriyor; sınıflandırma sezgisi var ama race condition/deadlock/Amdahl/throughput gibi temel teorik primitifler ve GIL'in salınma mekaniği (switch interval, C-extension, subinterpreter) eksik.

ADD 31-eszamanlilik/race-condition-deadlock.mdx | Race condition, deadlock, livelock, starvation kavramları | Senior paylaşılan durumun nasıl bozulduğunu/kilitlendiğini kavramsal olarak görmeden eşzamanlılık bug'larını teşhis edemez; ne-zaman dersinde bu sadece adı geçiyor.
ADD 31-eszamanlilik/latency-throughput-amdahl.mdx | Latency vs throughput, Amdahl yasası ve paralelleştirme sınırı | Senior "neyi optimize ediyorum" sorusunu ve paralelliğin teorik tavanını (seri kısmın önemi) bilmeden yanlış hedefe yatırım yapar.
ADD 31-eszamanlilik/gil-mekanik.mdx | GIL ne zaman bırakılır: switch interval, I/O, C-extension, subinterpreter (PEP 734) | Mevcut gil.mdx "thread paralel değil" der ama GIL'in I/O/numpy'da serbest bırakılma mekaniğini ve etrafından dolaşma stratejilerini içermiyor; mülakat ayırıcısı.

PROJECT 31-eszamanlilik/mini-proje-yuk-siniflandirici.mdx | İş yükü sınıflandırıcı laboratuvarı | I/O-bound vs CPU-bound teşhisi + GIL davranışı + doğru model seçimini (karar tablosu) somut benchmark'larla birleştirir.

## 32-paralellik

KAPSAM: 3 mevcut ders (threading, multiprocessing, concurrent-futures) API'leri tanıtıyor ama thread senkronizasyonu (Lock/deadlock önleme/queue), multiprocessing'in production tuzakları (spawn/fork, pickle, shared_memory, __main__ koruması) ve Executor ileri kullanımı (as_completed/Future API) eksik; bu en kritik üretim katmanı.

ADD 32-paralellik/thread-senkronizasyon.mdx | Lock, RLock, Semaphore, Event, Condition, queue.Queue ile producer-consumer | Senior paylaşılan durumu kilitlerle güvenli yönetmeden production'da sessiz veri bozulması ve deadlock üretir; mevcut threading.mdx senkronizasyona girmiyor.
ADD 32-paralellik/deadlock-onleme.mdx | Deadlock oluşumu, kilit sıralaması ve önleme stratejileri | Çoklu kilit kullanan her senior'ın bilmesi gereken en yaygın kilitlenme nedeni; threading dersinde yok.
ADD 32-paralellik/multiprocessing-tuzaklar.mdx | spawn/fork/forkserver, pickle sınırları, __main__ koruması, BLAS deadlock | Senior bu tuzakları bilmeden ya sonsuz süreç üretir ya da sessiz deadlock yaşar; platform farkları cross-platform üretimde kritik.
ADD 32-paralellik/process-iletisim-shared-memory.mdx | IPC (Queue/Pipe), Value/Array, shared_memory ve pickle/IPC maliyeti | Süreçler arası veri kopyalama maliyetini bilmeyen senior multiprocessing'den hiç hızlanma göremez; büyük numpy dizilerinde shared_memory zorunlu.
ADD 32-paralellik/future-as-completed.mdx | Future API (result/exception/cancel), as_completed, wait, exception yayılımı | Executor'da hata yayılımı ve ilk-biteni-işle deseni temiz eşzamanlı kodun anahtarı; mevcut concurrent-futures dersi yüzeysel kalıyor.
ADD 32-paralellik/joblib-loky.mdx | joblib/loky ile dayanıklı paralellik ve ProcessPoolExecutor deadlock senaryoları | DS/ML iş yüklerinde yaygın; senior stdlib Executor'ın deadlock sınırlarını ve loky alternatifini bilmeli.

PROJECT 32-paralellik/mini-proje-paralel-indirici.mdx | Paralel dosya/URL indirici ve toplu işleyici | ThreadPoolExecutor (I/O) + ProcessPoolExecutor (CPU) + as_completed + ilerleme gösterimini tek projede birleştirir.
PROJECT 32-paralellik/mini-proje-paralel-resim-isleme.mdx | Çoklu süreçle toplu görüntü işleme | multiprocessing + shared_memory + pickle maliyeti + chunk'lama kararlarını gerçek CPU-bound işte sentezler.

## 33-async

KAPSAM: 3 mevcut ders (async-temeli, asyncio.gather, sync-vs-async) coroutine/gather/antipattern temelini ve function coloring'i kapsıyor; ancak Task/Future ayrımı, event loop internals, structured concurrency (TaskGroup/cancellation/timeout), async context manager/iterator ve production ekosistemi (asyncpg/semaphore/backpressure) tamamen eksik. Bu track en çok dersi eksik olan.

ADD 33-async/task-create-vs-await.mdx | create_task ile gerçek eşzamanlılık, Coroutine vs Task vs Future ayrımı, run_in_executor | En çok karıştırılan konu; sadece await edince sıra sıra çalışma tuzağı ve bloklayan kodu thread'e taşıma senior refleksidir.
ADD 33-async/event-loop-internals.mdx | Event loop iç işleyişi: ready queue, I/O selector, suspend/resume, uvloop | Senior'u uzmandan ayıran katman; zor async bug'larını (takılma, cancellation kaybı) bu mekanik bilinmeden teşhis edilemez.
ADD 33-async/structured-concurrency.mdx | TaskGroup (3.11+), cancellation, CancelledError, asyncio.timeout, ExceptionGroup/except* | Modern Python'un gather'a üstün yolu; CancelledError'ı yutmak production'da sessiz kaynak sızıntısı yaratır, çoğu kurs hâlâ sadece gather öğretir.
ADD 33-async/async-context-iterator.mdx | async with/__aenter__, async for/__anext__, async generator, backpressure ve aclose | Senior async kaynak yönetimi (DB/HTTP session) ve streaming'i bilmeden bağlantı sızıntısı ve bellek patlaması yaşar.
ADD 33-async/async-production-pattern.mdx | httpx/asyncpg connection pool, Semaphore rate limiting, retry/backoff, backpressure | Teorik asyncio production'da yetmez; senior tek-client/pooling/semaphore tuzaklarını bilerek dış servisleri dayanıklı çağırır.
ADD 33-async/async-test-anyio.mdx | pytest-asyncio ile async test, async mock, anyio/Trio'ya genel bakış | Async kodu test edemeyen senior güvenilir servis yazamaz; anyio taşınabilir structured concurrency farkındalığı katar.

PROJECT 33-async/mini-proje-async-scraper.mdx | Eşzamanlı API/web tarayıcı (rate-limited) | httpx client + Semaphore + TaskGroup + retry/backoff + async context manager'ı dayanıklı bir tarayıcıda birleştirir.
PROJECT 33-async/mini-proje-async-pipeline.mdx | Async producer-consumer veri hattı | async queue + backpressure + async generator streaming + graceful cancellation'ı tek pipeline'da sentezler.

## 34-performans

KAPSAM: 3 mevcut ders (performans-dusunce, vectorization, native-hizlandirma) "önce ölç" felsefesi + numpy vektörizasyon + native farkındalık veriyor; ancak gerçek profiling araç zinciri (cProfile/py-spy/scalene/line_profiler), Big-O/veri yapısı karmaşıklığı, bellek profili/GC ve performans capstone'u eksik. Profiling pratiği hiç yok.

ADD 34-performans/profiling-araclari.mdx | cProfile/pstats, line_profiler, py-spy, scalene, flame graph okuma | Senior'ın birinci kuralı "tahmin etme ölç"; mevcut ders sadece timeit veriyor, gerçek hotspot bulma araç zinciri yok.
ADD 34-performans/big-o-veri-yapisi.mdx | Big-O sezgisi, list/dict/set/deque karmaşıklık tablosu, O(n) vs O(1) demosu | En büyük kazanç algoritmiktir; yanlış veri yapısı seçimi (list 'in' O(n) vs set O(1)) en yaygın gizli yavaşlama, browser'da öğretilebilir.
ADD 34-performans/string-collections-optimizasyon.mdx | join vs +=, deque/Counter/defaultdict, lru_cache memoization, kopyalama maliyeti | Günlük kod yazarken senior'ın otomatik uyguladığı algoritmik kazanımlar; + ile O(n²) string birleştirme klasik tuzak.
ADD 34-performans/bellek-profili-gc.mdx | Reference counting, cyclic GC, tracemalloc, memray, __slots__, OOM/sızıntı tespiti | Production'da en sık ölüm OOM ve yavaş sızıntıdır; çoğu kurs CPU'ya odaklanıp belleği atlar, senior refcount/GC mekaniğini bilmeli.
ADD 34-performans/buyuk-veri-out-of-core.mdx | Chunk'lama, generator lazy değerlendirme, np.memmap, out-of-core işleme | Belleğe sığmayan veriyi işlemek senior gerçeği; generator/memory-map ile bellek patlatmadan ölçeklenir.
ADD 34-performans/free-threading-jit-gelecek.mdx | PEP 703 free-threading (3.13t/3.14), PEP 744 JIT, PEP 659 specializing interpreter | 2026'da Python eşzamanlılık gerçeği değişiyor; senior ekip teknoloji kararında single-thread cezası/C-extension uyumu risk-fayda değerlendirmesi yapmalı (native-hizlandirma dersine sıkışmış, ayrı gerekli).

PROJECT 34-performans/mini-proje-darbogaz-avı.mdx | Yavaş kodu profille-ölç-optimize et döngüsü | cProfile/py-spy ile hotspot bulma + Big-O düzeltme + vectorization + doğrulamayı performans mühendisliği döngüsünde birleştirir.
PROJECT 34-performans/capstone-performans-karari.mdx | Eşzamanlılık + performans capstone: doğru aracı seç ve doğrula | Tüm fazı sentezler — darboğaz sınıflama (CPU/IO/bellek/network) + doğru eşzamanlılık/hızlandırma aracı seçimi + ölç-doğrula döngüsü.

---

Not: Mevcut dosya yolları (referans, çakışma kontrolü yapıldı): tüm önerilen dosya adları mevcut 12 dosyayla çakışmıyor. Track klasör kökü: `/Users/armert/Desktop/PythonOgretici/src/content/docs/<track-dir>/`. Ham araştırma kaynağı satır 208-412 arası (Eşzamanlılık ve Performans domaini), critique boşlukları satır 146-148, 181-187, 314-316, 513 (function coloring, native compilation ayrımı, free-threading farkındalık seviyesi, async-saf-mantık ayrımı) dikkate alındı.

I have comprehensive coverage now. The critique surfaces many senior/staff gaps (resilience patterns, outbox, saga, gRPC, webhooks, keyset pagination at DB level, OPA/multi-tenancy, VACUUM/bloat, distributed rate limiting, K8s ops, etc.). I have all I need. Let me compile the audit comparing existing lessons to the reference.

The 6 tracks map to:
- 35-http-rest → HTTP/REST/Pydantic section (lines 430-475)
- 36-fastapi → FastAPI/async/auth/test/architecture (476-654)
- 37-flask-django → Flask/Django/DRF (556-582)
- 38-orm → ORM/SQLAlchemy/migration/DB layer (541-554, 1063-1106)
- 39-ileri-backend → GraphQL/WS/caching/celery/security/deployment (584-669)
- 40-veri-muhendisligi → Data engineering (994-1172)

## 35-http-rest

KAPSAM: 5 mevcut ders (http-temelleri, json-api, pagination-auth, pydantic, rest-tasarimi); HTTP/REST/Pydantic temeli iyi ama protokol derinligi, REST olgunlugu, idempotency-key, hata sozlesmesi ve client-side dayaniklilik eksik.

ADD 35-http-rest/http-derinlemesine.mdx | HTTP Protokol Derinligi (HTTP/1.1 vs 2 vs 3, TLS handshake, connection lifecycle) | Bir bug'in kaynagi cogu zaman protokol seviyesindedir; multiplexing/head-of-line blocking ve TLS senior debug bilgisidir.
ADD 35-http-rest/cache-header-cors.mdx | Cache Header'lari ve CORS (Cache-Control, ETag, 304, preflight, SameSite) | Eksik Cache-Control veya yanlis CORS preflight production'da gorunmez hatalara yol acar ve junior'in atladigi alandir.
ADD 35-http-rest/rest-olgunluk.mdx | REST Olgunluk ve Hata Sozlesmesi (Richardson Maturity, HATEOAS, RFC 7807 problem+json) | API bir sozlesmedir; tutarli hata yaniti ve olgunluk seviyesi binlerce istemciyi kirmadan evrim saglar.
ADD 35-http-rest/idempotency-key.mdx | Idempotency-Key ve Guvenli POST Tekrari (odeme senaryosu) | Ag hatasinda tekrarlanan POST'un cift islem yaratmamasi senior'in tasarima gomdugu kritik dayaniklilik desenidir.
ADD 35-http-rest/api-versiyonlama.mdx | API Versiyonlama ve Geriye Uyumluluk (URL/header/media type, deprecation politikasi) | Yanlis versiyonlama karari geri donulemez; backward compatibility ve deprecation senior sorumlulugudur.
ADD 35-http-rest/keyset-pagination-derin.mdx | Keyset/Cursor Pagination Derinligi ve Deep-Pagination Cokusu | Offset pagination 100K offset'te DB seek nedeniyle coker; cursor stabilitesi gercek olcek bug'idir (critique B8.2).
ADD 35-http-rest/client-dayaniklilik.mdx | Istemci Tarafi Dayaniklilik (httpx retry, timeout, exponential backoff, connection pool) | Dis API tuketen senior, retry/backoff/timeout olmadan kirilgan entegrasyon uretir; client pooling tuzaklari maliyet yaratir.
ADD 35-http-rest/pydantic-v2-ileri.mdx | Pydantic v2 Ileri (field/model_validator, discriminated union, request vs response schema, mass-assignment savunmasi) | Request/response semasini ayirmamak ve over-posting (BOPLA/OWASP API3) en sik atlanan guvenlik aciklarindandir.

PROJECT 35-http-rest/proje-api-client-sdk.mdx | Dayanikli API Client SDK | http-derinlemesine + client-dayaniklilik + pydantic-v2 + cache-header birlestirir: retry/backoff'lu, tipli, cache-aware client.
PROJECT 35-http-rest/proje-rest-sozlesme.mdx | OpenAPI-First REST Sozlesme Tasarimi | rest-olgunluk + idempotency-key + api-versiyonlama + hata sozlesmesi (problem+json) birlestiren contract-first tasarim.

## 36-fastapi

KAPSAM: 4 mevcut ders (fastapi-temeli, pydantic-model, dependency-auth, test-deploy); temel iyi ama async-blocking gercekligi, katmanli mimari, derin auth (OAuth2/JWT lifecycle), web guvenligi, mimari desenler ve gozlemlenebilirlik eksik.

ADD 36-fastapi/async-blocking.mdx | Async Event Loop ve Blocking Cagri Tuzagi (run_in_executor, def vs async def endpoint) | Async endpoint icinde blocking cagri production cokme #1 sebebidir; FastAPI'nin threadpool davranisini bilmek sarttir.
ADD 36-fastapi/katmanli-mimari.mdx | Katmanli FastAPI Mimarisi (APIRouter, routers/services/repositories, lifespan, middleware, exception handler) | Tek dosyalik main.py'den modul-bazli production yapisina gecis junior'i senior'dan ayiran somut farktir.
ADD 36-fastapi/jwt-oauth2-derin.mdx | JWT ve OAuth2 Derinligi (alg:none tuzagi, exp/imza dogrulama, refresh token rotation, Authorization Code + PKCE) | Auth en cok acigin oldugu alandir; refresh rotation/revocation ve PKCE bilmemek tum sistemi acar.
ADD 36-fastapi/yetkilendirme-bola.mdx | Yetkilendirme ve BOLA/IDOR Onleme (RBAC/ABAC, ownership kontrolu, BFLA, scope) | BOLA (OWASP API1) en sik gercek dunya acigi; her istekte sahiplik kontrolu hicbir baslangic kursunda yoktur.
ADD 36-fastapi/web-guvenligi-owasp.mdx | Web/API Guvenligi (OWASP Web & API Top 10, XSS/CSRF/SSRF, guvenli header'lar, input validation vs output encoding) | Senior icin guvenlik her satirin arka planinda calisan dusunce bicimidir; SSRF/mass-assignment Python tuzaklaridir.
ADD 36-fastapi/api-test-stratejisi.mdx | API Test Stratejisi (dependency override, test DB izolasyonu, respx/responses mock, factory_boy, guvenlik/regresyon testi) | Dependency override ve test DB izolasyonu olmadan regresyon korkusuyla refactor edilemez; yuzeysel testin otesi.
ADD 36-fastapi/mimari-desenler.mdx | Temiz Backend Mimarisi (Repository/Unit of Work/service layer, DIP, DTO vs domain vs ORM model, hexagonal, modular monolith) | Senior'i staff'a tasiyan sey framework degil mimaridir; framework'ten bagimsiz test edilebilir tasarim.
ADD 36-fastapi/gozlemlenebilirlik.mdx | FastAPI Gozlemlenebilirlik (structured JSON log, correlation/request ID, Prometheus metrics, OpenTelemetry tracing, Sentry) | Gozlemlenebilir olmayan sistem production-ready degildir; 'neden yavas/patladi' ancak boyle cevaplanir.
ADD 36-fastapi/deployment-prod.mdx | Production Deployment (gunicorn+uvicorn worker tuning, graceful shutdown/SIGTERM, liveness/readiness probe, Docker, nginx reverse proxy) | 'Localde calisiyor' yeterli degil; worker formulu, graceful shutdown ve health check olmadan servis production-ready olmaz.
ADD 36-fastapi/resilience-patterns.mdx | Dayaniklilik Desenleri (circuit breaker, bulkhead, timeout budget, retry storm/thundering herd, backpressure/load shedding) | Dagitik sistemde cascading failure'in ana sebebi; sadece retry/backoff yetmez (critique A6.2, kritik).
ADD 36-fastapi/streaming-sse-upload.mdx | Streaming Response, Server-Sent Events ve Dosya Yukleme | Buyuk yanit/dosya streaming ve SSE, bellek patlatmadan ve WebSocket'e gerek kalmadan canli veri akisinin dogru cozumudur.

PROJECT 36-fastapi/proje-production-backend.mdx | Production-Grade FastAPI Servisi (Capstone) | katmanli-mimari + jwt-oauth2 + yetkilendirme-bola + api-test + gozlemlenebilirlik + deployment'i uctan uca birlestiren tam sistem.
PROJECT 36-fastapi/proje-yuk-testi.mdx | Yuk Testi ve Darbogaz Analizi (locust/k6) | async-blocking + resilience-patterns + gozlemlenebilirlik birlestirir: yuk altinda darbogaz tespiti ve worker tuning.

## 37-flask-django

KAPSAM: 4 mevcut ders (django-temeli, django-orm-admin, flask, framework-secimi); kavramsal giris iyi ama Flask uretim desenleri, Django/DRF derinligi (serializer/viewset/permission/throttling), WSGI vs ASGI ve Django guvenlik defaultlari eksik.

ADD 37-flask-django/wsgi-asgi.mdx | WSGI vs ASGI ve Sunucu Modeli (senkron vs asenkron, app/request context, thread-local tuzaklari) | Senior framework secimini gerekce ile savunur; WSGI/ASGI farkini bilmeden Flask/FastAPI karsilastirmasi ezbere kalir.
ADD 37-flask-django/flask-uretim.mdx | Flask Uretim Desenleri (blueprint, application factory, uzanti ekosistemi, Jinja2 auto-escaping, REST + hata yonetimi) | Flask devasa legacy ve mikroservis tabaninda; 'magic yok' bir framework'te uretim yapisi kurmak senior yetkinligidir.
ADD 37-flask-django/drf-derin.mdx | DRF Derinligi (Serializer vs ModelSerializer, APIView vs ViewSet vs GenericView, router, authentication/permission siniflari, throttling) | DRF'in serializer/viewset/permission katmanlari Django REST'in omurgasidir ve django-orm-admin dersinde sadece deginiliyor.
ADD 37-flask-django/django-orm-performans.mdx | Django ORM Performans Tuzaklari (QuerySet lazy evaluation, select_related vs prefetch_related, sessizce N+1, annotate/aggregate, count vs len, bulk) | ORM'i 'kolay' diye yuzeysel kullanmak en buyuk performans katilidir; select_related'in sessizce N+1'e dusmesi senior tuzagidir.
ADD 37-flask-django/django-guvenlik-middleware.mdx | Django Guvenlik Defaultlari, Middleware ve Signals (CSRF/XSS/SQLi korumasi, custom middleware lifecycle, signal antipattern) | Django'nun yerlesik guvenligini ve middleware/signal yasam dongusunu anlamak; signal'in ne zaman antipattern oldugunu bilmek.
ADD 37-flask-django/django-ayarlar-async.mdx | Django Settings Yonetimi ve Async Django (ortam bazli config, ASGI ile async view, settings split) | Ortam bazli settings (12-factor) ve async Django, modern Django uretiminin atlanan ama kritik parcasidir.
ADD 37-flask-django/vacuum-bloat.mdx | PostgreSQL VACUUM/Bloat ve Long Transaction Zarari | 'DB neden sisiyor' sorusu uretimde gercektir; autovacuum ve uzun transaction bloat'i ham'da var, mufredatta yok (critique B).

PROJECT 37-flask-django/proje-drf-api.mdx | DRF ile Cok-Kullanicili REST API | drf-derin + django-orm-performans + django-guvenlik birlestirir: serializer/permission/throttling'li, N+1-optimize API.
PROJECT 37-flask-django/proje-framework-kiyas.mdx | Ayni API'yi Flask + FastAPI + Django ile Kurup Kiyaslama | wsgi-asgi + flask-uretim + framework-secimi birlestirir: gerekceli framework karar matrisi pratigi.

## 38-orm

KAPSAM: 4 mevcut ders (orm-nedir, sqlalchemy, migration, pool-performans); ORM/SQLAlchemy/Alembic temeli iyi ama ham SQL/DB-API katmani, ileri SQL (window/CTE), index/EXPLAIN, transaction izolasyonu, veri modelleme ve async SQLAlchemy eksik.

ADD 38-orm/db-api-ham.mdx | Ham DB Katmani (DB-API 2.0, parametre binding ile SQL injection onleme, connection/cursor lifecycle, executemany) | ORM'in altindaki katman; string-format yerine parametre binding ve cursor yasam dongusu hata ayiklarken inilmesi gereken yerdir.
ADD 38-orm/ileri-sql-window-cte.mdx | Ileri SQL: Window Functions ve CTE (ROW_NUMBER/RANK/DENSE_RANK ties, LAG/LEAD, frame clause, recursive CTE) | Window/CTE junior'i senior'dan ayiran sinir cizgisidir ve neredeyse her DE/backend mulakatinda cikar.
ADD 38-orm/index-explain.mdx | Index, Sorgu Plani ve Optimization (B-tree, composite leftmost-prefix, covering/partial index, EXPLAIN ANALYZE okuma) | Yavas sorguyu EXPLAIN ile teshis edip dogru index koymak senior'in asil ayirt edici becerisidir; 'her seye index' anti-pattern.
ADD 38-orm/transaction-izolasyon.mdx | Transaction, ACID, Izolasyon Seviyeleri ve Eszamanlilik (dirty/non-repeatable/phantom read, MVCC, deadlock, optimistic/pessimistic lock) | Para/stok/rezervasyon sisteminde transaction sinirini yanlis cizmek veri bozulmasidir; izolasyon trade-off'u mulakatta ve incident'ta olculur.
ADD 38-orm/veri-modelleme.mdx | Veri Modelleme, Normalizasyon ve Denormalizasyon (1NF-BCNF, OLTP vs OLAP, surrogate vs natural key, audit/soft delete, jsonb) | Sema tasarimi geri donusu en pahali karardir; bilincli ne zaman denormalize edilecegini bilmek senior yargisidir.
ADD 38-orm/sqlalchemy-derin.mdx | SQLAlchemy 2.0 Derin (Core vs ORM hibrit, Session lifecycle/identity map, Unit of Work, flush vs commit, lazy/selectin/joined loading) | Yanlis session yonetimi sizinti ve stale data uretir; CRUD icin ORM, agir sorgu icin Core hibrit kullanimi senior tercihidir.
ADD 38-orm/async-sqlalchemy.mdx | Async SQLAlchemy ve Async Driver'lar (asyncpg pool, async session, FastAPI ile entegrasyon) | FastAPI async-first oldugu icin async SQLAlchemy + asyncpg pool yuksek-throughput backend'in temelidir ve mevcut derslerde yok.
ADD 38-orm/zero-downtime-migration.mdx | Zero-Downtime Sema Degisimi Pratigi (expand-contract, CREATE INDEX CONCURRENTLY, NOT NULL ekleme sirasi, autogenerate sinirlari) | Mevcut migration dersi expand-contract'i kavramsal aniyor; CI/CD deploy akisiyla baglanmis pratik (critique B8.6) sart.
ADD 38-orm/idempotency-db.mdx | DB Seviyesinde Idempotency ve Outbox Pattern (unique constraint + upsert, dual-write problemi, transactional messaging) | Idempotency-key'i DB enforcement'a baglamak ve outbox, distributed systems'in #1 veri-butunlugu tuzagidir (critique B8.4/A6.3, kritik).
ADD 38-orm/null-mantik-join-fanout.mdx | NULL Uc-Degerli Mantik ve JOIN Fan-out Tuzagi | = NULL neden calismaz, NOT IN + NULL tuzagi ve coklu join'in aggregate'i sessizce sismesi en pahali sessiz bug turleridir.

PROJECT 38-orm/proje-analitik-sorgu.mdx | Analitik Sorgu Motoru (window/CTE ile top-N, running total, hiyerarsi) | ileri-sql-window-cte + index-explain + null-mantik birlestirir: gercek raporlama sorgulari ve plan optimizasyonu.
PROJECT 38-orm/proje-rezervasyon-sistemi.mdx | Eszamanli Rezervasyon/Stok Sistemi | transaction-izolasyon + idempotency-db + sqlalchemy-derin + async-sqlalchemy birlestirir: race-condition'siz, idempotent yazma.

## 39-ileri-backend

KAPSAM: 4 mevcut ders (graphql-websocket, caching-redis, background-celery, web-guvenligi); ileri backend konularina kavramsal giris iyi ama olcekte WebSocket pub/sub, cache invalidation derinligi, Celery teslimat garantileri, distributed rate limiting, gRPC, webhook ve multi-tenancy eksik.

ADD 39-ileri-backend/cache-invalidation.mdx | Cache Invalidation ve Stampede Onleme (cache-aside/read-through/write-through, TTL, stale-while-revalidate, thundering herd, cache key tasarimi) | Caching'in en zor kismi invalidation'dir ve hicbir yerde ogretilmez; cache stampede production cokme sebebidir.
ADD 39-ileri-backend/distributed-rate-limit.mdx | Distributed Rate Limiting (token bucket/sliding window, Redis Lua ile atomik, race-condition-free, distributed lock/Redlock) | Token bucket'i Redis'te atomik (Lua script) uygulamadan dagitik rate limit yarismaci durum uretir (critique B; brute-force/API4 savunmasi).
ADD 39-ileri-backend/celery-garantiler.mdx | Celery Teslimat Garantileri ve Is Akisi (at-least-once, idempotent task, retry/backoff, chain/group/chord, dead-letter, Flower, RQ/Dramatiq/arq kiyas) | at-least-once teslimat ve duplicate isleme (idempotency) bilinmeden background job production-ready degildir; mevcut ders bunu aniyor.
ADD 39-ileri-backend/websocket-olcek.mdx | Olcekte WebSocket ve Gercek-Zamanli Mimari (connection manager, broadcast, sticky session, Redis pub/sub ile coklu worker, SSE vs WS vs polling) | WebSocket'in coklu worker'da pub/sub ile olceklenmesi ve sticky session atlanan ama gercek olcek gereksinimidir.
ADD 39-ileri-backend/graphql-derin.mdx | GraphQL Derinligi (schema/query/mutation/subscription, DataLoader ile N+1, query depth/complexity limiti, introspection riski) | GraphQL'in kendine ozgu N+1 (DataLoader) ve guvenlik (depth/complexity) sorunlarini bilmek senior degerlendirmesidir.
ADD 39-ileri-backend/grpc-protobuf.mdx | gRPC ve Protobuf (servisler-arasi RPC, schema-first, streaming, REST ile kiyas) | Mikroservis dunyasinda REST disi standart; servisler-arasi iletisimde staff bunu bilir (critique B; hic yok).
ADD 39-ileri-backend/webhook-tasarimi.mdx | Webhook Tasarimi (signing/dogrulama, retry, idempotent receiver, replay onleme) | Ucuncu-parti entegrasyonun temeli; gelen webhook'u guvenli ve idempotent islemek senior sorumlulugudur (critique B).
ADD 39-ileri-backend/saga-distributed-tx.mdx | Saga ve Distributed Transaction (2PC alternatifleri, transaction sinir cizme, compensating action) | Mikroservis denince transaction sinir sorusu cikar; saga deseni tamamen eksiktir (critique B8.5).
ADD 39-ileri-backend/multi-tenancy-opa.mdx | Multi-Tenancy Izolasyonu ve Policy Engine (tenant izolasyon stratejileri, OPA ile authorization, row-level security) | Tenant izolasyonu en pahali SaaS guvenlik bug'idir; policy engine (OPA) ile authorization derinligi eksik (critique B8.10).

PROJECT 39-ileri-backend/proje-realtime-chat.mdx | Olceklenebilir Gercek-Zamanli Chat/Bildirim | websocket-olcek + cache-invalidation + distributed-rate-limit birlestirir: coklu worker pub/sub'li, rate-limitli canli sistem.
PROJECT 39-ileri-backend/proje-async-is-platformu.mdx | Idempotent Async Is Akisi Platformu | celery-garantiler + webhook-tasarimi + saga-distributed-tx birlestirir: dis entegrasyonlu, retry/dead-letter'li dayanikli pipeline.

## 40-veri-muhendisligi

KAPSAM: 4 mevcut ders (etl-pipeline, nosql, olcek-karari, veri-ambari); olcek karari ve ambar kavramlari iyi tanitilmis ama dimensional modeling derinligi (SCD2), orkestrasyon (Airflow/dbt) pratigi, idempotent pipeline mekanigi, NoSQL modelleme ve columnar/Spark detayi eksik.

ADD 40-veri-muhendisligi/dimensional-scd2.mdx | Dimensional Modeling ve SCD Type 2 (fact vs dimension, star vs snowflake, grain, surrogate key, time-travel sorgu, Kimball/medallion) | SCD Type 2 (gecmisi koruyan versiyonlama) cogu kursta yoktur; 'satis anindaki musteri bolgesi' ancak boyle yanitlanir.
ADD 40-veri-muhendisligi/idempotent-pipeline.mdx | Idempotent Pipeline Mekanigi (partition-overwrite/MERGE upsert, incremental load, watermark/CDC, backfill, late-arriving veri, failure recovery) | Idempotency production veri muhendisliginin en kritik kavramidir; rerun'da veri ikilenmesi mevcut etl dersinde sadece aniliyor.
ADD 40-veri-muhendisligi/airflow-dbt.mdx | Airflow ve dbt Pratigi (DAG/task/operator, idempotent task, XCom/sensor/backfill, dbt model/ref/test/contract, breaking change yakalama) | Cron-script ile pipeline yonetmek senior seviyesinde kabul edilmez; orkestrasyon + transformasyon + data contract pratigi sart.
ADD 40-veri-muhendisligi/nosql-modelleme.mdx | NoSQL Modelleme Derinligi (MongoDB document, embed vs reference karari, aggregation pipeline; Redis pattern'leri; CAP/eventual consistency; polyglot persistence) | NoSQL'i ne zaman, neden secmek mimari karardir; embed-vs-reference ve CAP/eventual consistency bilmeden NoSQL tuzaga duser.
ADD 40-veri-muhendisligi/columnar-spark-derin.mdx | Columnar Formatlar ve PySpark Derinligi (Parquet/Arrow, predicate pushdown, lazy evaluation, shuffle maliyeti, broadcast join, partitioning sezgisi) | Ölçek dersi araclari taniyor ama shuffle maliyeti, broadcast join ve partition boyutu (~100MB) sezgisi senior performans karari.
ADD 40-veri-muhendisligi/batch-streaming.mdx | Batch vs Streaming ve Teslimat Semantigi (exactly-once vs at-least-once, exactly-once illusion, dead-letter, exactly-once gercegi) | Sistem geneli teslimat garantileri (at-least-once gercegi) baglanmadan veri pipeline guvenilir degildir (critique A6.2 baglami).
ADD 40-veri-muhendisligi/veri-madenciligi.mdx | Veri Madenciligi (association rules: support/confidence/lift, Apriori/FP-Growth, anomaly detection: z-score/IQR/Isolation Forest/LOF, imbalanced veri) | Sepet analizi ve fraud/anomali tespiti klasik problemlerdir; lift'in korelasyon-degil-nedensellik tuzagi yaniltici icgoru uretir.

PROJECT 40-veri-muhendisligi/proje-warehouse-etl.mdx | SCD2'li Veri Ambari + Idempotent ETL | dimensional-scd2 + idempotent-pipeline + airflow-dbt birlestirir: rerun-guvenli, gecmisi koruyan uctan uca pipeline.
PROJECT 40-veri-muhendisligi/proje-olcek-kiyas.mdx | Ayni Analitik Isi pandas/DuckDB/Spark ile Cozup Kiyaslama | olcek-karari + columnar-spark-derin + idempotent-pipeline birlestirir: dogru olcek araci secimi ve shuffle/partition tuning pratigi.

I now have a complete picture. The existing lessons cover the basics but consistently stop at "it works" — the senior gaps (GUI threading/responsiveness, layout managers depth, MVC/state, model/view, signing/notarization; scraping anti-bot/resilience, async concurrency, data persistence, API consumption, RPA, ethics-beyond-robots) are missing. Here is the audit.

## 41-gui

KAPSAM: Mevcut 4 ders (gui-nedir, tkinter, pyqt, paketleme) olay-güdümlü mantığı + temel widget yerleşimi + signal/slot + PyInstaller'ı tanıtıyor ama hepsi "çalışıyor" seviyesinde kalıyor; senior'ı junior'dan ayıran responsiveness (donma), state/mimari, model/view, threading ve gerçek dağıtım (imzalama/notarization) tamamen eksik.

ADD 41-gui/arayuz-donma-threading.mdx | Uzun İş ve Arayüz Donması: after()/QThread ile Çözüm | Senior'ın en kritik GUI bilgisi — uzun iş main thread'i bloklarsa arayüz donar; Tkinter after()/queue ve Qt QThread/QThreadPool ile çözüm ham araştırmanın "çoğu kursun atladığı #1" maddesi.
ADD 41-gui/tkinter-layout-state.mdx | Geometry Manager Derinliği ve StringVar/trace ile Veri-UI Senkronu | pack vs grid vs place seçimi, karıştırma tuzağı ve StringVar/IntVar + trace ile UI'yi veriden türetme; mevcut tkinter dersi sadece pack() gösteriyor, layout kararı ve state binding yok.
ADD 41-gui/event-driven-mimari.mdx | Event Loop, Observer Deseni ve MVC/MVVM | Olay döngüsü mekaniği (olay kuyruğu/dispatch), callback/observer ile gevşek bağlama ve arayüz-mantık-veri ayrımı; widget kodu ezberi yerine mimari kavram öğretmek senior çizgisi.
ADD 41-gui/qt-model-view.mdx | Qt Model/View Mimarisi: Büyük Veriyi Performanslı Gösterme | QAbstractItemModel ile binlerce satırı donmadan gösterme ve veri-görünüm ayrımı; ciddi masaüstü uygulamalarının ölçeklenme sırrı, mevcut pyqt dersinde hiç yok.
ADD 41-gui/qt-threading-segfault.mdx | Qt'de Güvenli Threading: Sinyalle Veri Taşıma ve Referans Tuzağı | GUI'ye sadece main thread dokunur kuralı, QThread/QRunnable ile worker ve sinyal-referans tuzağı (yanlış kullanım = segfault); başlangıç eğitimlerinin neredeyse hiç değinmediği konu.
ADD 41-gui/ttk-stil-tema.mdx | ttk, Tema ve Modern Görünüm (QSS) | ttk widget'ları/stil ile klasik Tk'den modern görünüme geçiş ve Qt'de QSS; "neden uygulamalarım eski görünüyor" sorusunun cevabı, üretim kalitesi farkı.
ADD 41-gui/menu-dialog-cok-pencere.mdx | Menü, Dialog ve Çok Pencereli Uygulama Mimarisi | Menu bar, dosya/onay/girdi dialog'ları ve çok pencereli sınıf-tabanlı düzen; tek pencerelik oyuncak örnekten gerçek uygulama mimarisine geçiş.
ADD 41-gui/imzalama-notarization.mdx | Kod İmzalama ve Notarization: Gerçek Dağıtım | macOS code signing + notarization (Gatekeeper), Windows SmartScreen/antivirüs yanlış pozitifleri ve cross-compile yokluğu (her OS ayrı build); mevcut paketleme dersi .exe üretip duruyor, "ship etme"nin asıl zor yarısı eksik.
ADD 41-gui/pyinstaller-ileri-tesis.mdx | PyInstaller İleri: Spec, Hidden Imports ve Eksik Bağımlılık Teşhisi | Spec dosyası, hidden imports, datas/binaries ve "paketlendi ama çalışmıyor" teşhisi; gerçek projelerde PyInstaller'ın en çok zaman yediği nokta, mevcut ders sadece --onefile gösteriyor.

PROJECT 41-gui/proje-crud-masaustu.mdx | SQLite Destekli CRUD Masaüstü Aracı | tkinter widget + grid layout + StringVar/state + after()/thread ile donmayan veritabanı işlemleri + menü/dialog'u birleştirir (modül-sonu mini proje).
PROJECT 41-gui/proje-qt-dosya-isleyici.mdx | Qt Arka Plan İşleyici: İlerleme Çubuklu Toplu Dosya Aracı | QThread/QRunnable + sinyalle ilerleme bildirimi + model/view liste + QSS stil + PyInstaller paketlemeyi uçtan uca birleştiren orta ölçekli uygulama.

## 42-otomasyon

KAPSAM: Mevcut 4 ders (scraping-temeli, tarayici-otomasyonu, scrapy, cli-otomasyon) araç tanıtımını (requests+BS4, Selenium/Playwright, Scrapy, argparse/click/typer) iyi yapıyor ama dayanıklı/üretim seviyesi scraping (retry/backoff, rate limiting, anti-bot, async eşzamanlılık), toplanan veriyi kalıcılaştırma, API tüketimi ve masaüstü/RPA otomasyonu eksik; etik kısmı robots.txt'te kalıyor, ToS/yasal boyut yok.

ADD 42-otomasyon/dayanikli-scraping.mdx | Dayanıklı İstek: Retry, Backoff, Timeout ve Oturum Yönetimi | requests.Session, timeout, üstel backoff ile yeniden deneme ve bağlantı havuzu; gerçek dünyada ağ hataları kaçınılmaz, mevcut dersler tek time.sleep(1) ile geçiştiriyor.
ADD 42-otomasyon/anti-bot-rate-limit.mdx | Anti-Bot Savunmalarını Aşma ve Saygılı Rate Limiting | User-Agent rotasyonu, header/cookie yönetimi, proxy, rate limit ve IP banı; "neden bloklandım" sorusu ve siteyi yormama sorumluluğu, mevcut etik dersinin pratik devamı.
ADD 42-otomasyon/async-scraping-httpx.mdx | Eşzamanlı Kazıma: httpx/aiohttp + asyncio.Semaphore | async client ile paralel istek ve Semaphore ile eşzamanlılık limiti; binlerce sayfayı Scrapy'siz hızlı/dayanıklı çekmenin senior yöntemi, I/O-bound concurrency'nin gerçek uygulaması.
ADD 42-otomasyon/veri-kalicilastirma.mdx | Kazınan Veriyi Kaydetme: CSV, JSON, SQLite ve Idempotent Yazma | Toplanan veriyi yapılandırılmış kaydetme, tekrar çalıştırınca çift kayıt yapmama (idempotency) ve artımlı kazıma; veri toplamanın yarısı, mevcut derslerde "yazdır" ile bitiyor.
ADD 42-otomasyon/api-tuketme.mdx | Scraping Yerine API: REST İstemcisi, Sayfalama ve Auth | JSON API tüketme, pagination, API key/token auth ve rate limit/quota; çoğu zaman HTML kazımak yerine resmî API daha sağlam — senior önce API'yi arar, hiç ele alınmamış.
ADD 42-otomasyon/scraping-etik-yasal.mdx | Scraping'in Etik ve Yasal Sınırları: ToS, Telif, Kişisel Veri | robots.txt ötesinde hizmet şartları (ToS), telif, KVKK/GDPR kişisel veri ve hız/yük sorumluluğu; senior yasal riski önceden değerlendirir, mevcut ders sadece robots.txt'e değiniyor.
ADD 42-otomasyon/playwright-ileri.mdx | Playwright İleri: Bekleme Stratejisi, Ağ Yakalama ve Oturum | Akıllı bekleme (auto-wait vs explicit), ağ isteklerini yakalama (gizli API bulma), login/oturum saklama ve headless/screenshot; mevcut tarayıcı dersi sadece "aç-tıkla" seviyesinde.
ADD 42-otomasyon/masaustu-otomasyon-rpa.mdx | Masaüstü Otomasyonu (RPA): pyautogui ile GUI Olmayan İşleri Otomatikleştirme | Fare/klavye otomasyonu, ekran görüntüsü/görüntü eşleme ve API'si olmayan eski programları sürme; web dışı otomasyonun tamamen eksik olan boyutu, gerçek iş otomasyonunda sık.
ADD 42-otomasyon/dosya-izleme-watchdog.mdx | Dosya/Sistem Olaylarına Tepki: watchdog ile Tetiklenen Otomasyon | Klasör değişikliklerini izleyip otomatik tepki (watchdog), schedule'a alternatif olay-tabanlı tetikleme; "dosya gelince işle" senaryosu, mevcut CLI dersi sadece zamanlı (schedule) görevi gösteriyor.

PROJECT 42-otomasyon/proje-fiyat-takip.mdx | Zamanlı Fiyat Takip ve Bildirim Botu | requests/httpx + BS4 parse + retry/backoff + SQLite kalıcılaştırma + schedule ile periyodik çalışma + fiyat düşünce bildirimi birleştirir.
PROJECT 42-otomasyon/proje-async-toplu-kazima.mdx | Async Toplu Kazıyıcı ve Rapor CLI'si | httpx async + Semaphore rate limit + dayanıklı retry + CSV/JSON çıktı + typer/rich CLI arayüzünü uçtan uca birleştiren ölçekli kazıma aracı.
PROJECT 42-otomasyon/proje-api-veri-pipeline.mdx | API'den Veri Çekip İşleyen Otomasyon Pipeline'ı | API tüketme (pagination + auth) + idempotent SQLite yazma + watchdog/schedule tetikleme + rich raporlamayı birleştiren, scraping'e başvurmadan veri toplama projesi.

Yeterli veriye sahibim. Mevcut dersleri ve referansı detaylı inceledim. Şimdi her track için eksikleri belirliyorum. Mevcut dersleri tekrar kontrol ederek çakışma olmamasını sağlıyorum.

Mevcut dersler:
- **43-linux**: ortam-degiskenleri, secret-yonetimi, shell-temelleri (3 ders)
- **44-docker**: compose, docker-nedir, dockerfile, k8s-tanitim (4 ders)
- **45-cicd**: bulut-serverless, cicd-nedir, github-actions (3 ders)
- **46-guvenlik**: observability, slo-alerting, uygulama-guvenligi (3 ders)

Referans çok zengin. Karşılaştırma tamamlandı, çıktıyı üretiyorum.

## 43-linux

KAPSAM: Mevcut 3 ders (shell-temelleri, ortam-degiskenleri, secret-yonetimi) yuzeysel; shell sadece ls/cd/cat/grep'e deginiyor, uretim debug'i (process, izin, SSH, systemd) ve reproducible ortam (uv/venv) tamamen eksik — senior icin Linux zemininin en az yarisi yok.

ADD 43-linux/dosya-sistemi-ve-izinler.mdx | Linux dosya sistemi hiyerarsisi (/etc, /var/log, /tmp) ve izinler (chmod/chown, rwx, 'permission denied') | Uretimde log'a erisim ve servis dosya izinleri sorunlarini cozmek senior'in gunluk isi.
ADD 43-linux/process-yonetimi.mdx | Process yonetimi: ps, top/htop, kill, kill -9, nohup, jobs, fg/bg | Donmus/kaynak yiyen prod process'ini teshis edip oldurmek temel uretim mudahalesidir.
ADD 43-linux/metin-isleme-ve-log-analizi.mdx | grep/sed/awk/cut/sort/uniq/wc + pipe/redirection (>, 2>&1) ile log analizi, tail -f ile canli izleme | Log analizinin omurgasi bu araclardir; aggregator yokken uretim hatasi boyle bulunur.
ADD 43-linux/ssh-ve-uzak-sunucu.mdx | SSH ile uzak sunucuya baglanma: anahtar tabanli kimlik, ssh-keygen, ~/.ssh/config, sudo/root mantigi | Her uzak deployment ve debug oturumu SSH ile baslar; key-based auth guvenlik gereksinimidir.
ADD 43-linux/systemd-ve-servis-yonetimi.mdx | systemd ile servis baslatma/durdurma (systemctl), journalctl ile log okuma, kaynak izleme (df, du, free, lsof) | VM/bare-metal deployment'ta uygulamayi servis olarak kosmak ve disk/port darbogazi teshisi senior bilgisidir.
ADD 43-linux/bash-scripting.mdx | Bash script yazma: shebang, degiskenler, if/for, exit code, basit otomasyon | Deployment ve bakim adimlarini otomatize etmek, CI ve container entrypoint'leri okumak icin sart.
ADD 43-linux/venv-ve-uv-derinlemesine.mdx | Sanal ortam, venv/pip sinirlari, uv workflow (init/add/sync), uv.lock + hash, --frozen/--locked | Reproducible ('bende calisiyordu' biten) ortam senior'in temel sorumlulugu; uv 2026 fiili standart.
ADD 43-linux/12-factor-app.mdx | 12-Factor App metodolojisi: 12 faktorun ozeti, config-koddan-ayirma, stateless process, dev/prod paritesi | Uretime-tasinabilir uygulama tasariminin anayasasi; mevcut env/secret dersleri bunu adlandirip cerceve vermiyor.
ADD 43-linux/pydantic-settings-config.mdx | pydantic-settings (BaseSettings) ile tipli/dogrulanan config, .env.example pattern, zorunlu vs varsayilan deger | Senior, raw os.environ yerine tipli ve sinirda dogrulanan config kullanir; mevcut ortam-degiskenleri dersi bunu icermiyor.

PROJECT 43-linux/proje-log-tetikci.mdx | "Log Dedektifi" CLI: bir Nginx/app log dosyasini grep+awk+sort ile analiz eden bash script | Metin isleme, pipe, bash scripting ve exit code'u tek pratikte birlestirir.
PROJECT 43-linux/proje-prod-ortam-kurulumu.mdx | "Reproducible Servis Iskeleti": uv ile kilitli ortam + pydantic-settings config + systemd unit dosyasi | venv/uv, 12-factor, config ve systemd'yi uctan uca uretim-hazir kuruluma baglar.

## 44-docker

KAPSAM: Mevcut 4 ders (docker-nedir, dockerfile, compose, k8s-tanitim) iyi bir temel veriyor ama ileri Docker (multi-stage tek basina compose'a sikismis, image guvenligi/scanning/non-root/distroless yok) ve K8s sadece 'tanitim' seviyesinde — senior icin uretim-hazir image ve gercek K8s operasyonu eksik.

ADD 44-docker/multi-stage-ve-image-optimizasyonu.mdx | Multi-stage build derinlemesine, uv ile build/runtime ayrimi, base image secimi (slim/alpine/distroless), layer cache stratejisi | 1GB image'i ~180MB'a indirmek hem maliyet hem saldiri yuzeyi meselesi; mevcut compose dersinde sadece deginiliyor.
ADD 44-docker/image-guvenligi-ve-tarama.mdx | Non-root user (USER), read-only fs, no-new-privileges, Trivy/Grype ile CVE tarama, SBOM, cosign ile imzalama | Root container privilege escalation riski; image scanning ve provenance supply-chain savunmasinin parcasi.
ADD 44-docker/container-kaynak-limitleri.mdx | Container resource limits (CPU/memory), cgroup, OOMKilled, Python'un container memory'yi nasil gordugu | Critique'in 'kritik/onemli' isaretledigi bosluk; limit verilmeyen container ve Python'un yanlis memory gorusu prod'da sessiz OOM yapar.
ADD 44-docker/graceful-shutdown-ve-entrypoint.mdx | SIGTERM yakalama (graceful shutdown), HEALTHCHECK, restart policy, tini/dumb-init ile zombie process, gunicorn/uvicorn worker | Orchestrator pod oldururken SIGTERM'i yutmayan servis veri kaybeder; PID 1/zombie sorunu senior detayidir.
ADD 44-docker/k8s-gercek-operasyon.mdx | K8s gercek operasyon: Deployment/Service/ConfigMap/Secret manifest okuma, liveness/readiness/startup probe, HPA, resource request/limit | Critique 'kritik': 2026 staff backend'i K8s manifest/probe okumayi bilmeli; mevcut k8s-tanitim 'genel bakis'ta kaliyor.

PROJECT 44-docker/proje-uretim-hazir-image.mdx | "Production-Grade Image": bir FastAPI app icin multi-stage, non-root, Trivy-taranmis, healthcheck'li Dockerfile | Multi-stage, image guvenligi, graceful shutdown ve gunicorn worker'i tek artefaktta birlestirir.
PROJECT 44-docker/proje-compose-stack-k8s.mdx | "Compose'tan K8s'e": app+Postgres+Redis compose stack'ini K8s manifest'lerine (Deployment+Service+probe+HPA) cevirme | Compose, probe, resource limit ve K8s operasyonunu tek uctan uca gecisle baglar.

## 45-cicd

KAPSAM: Mevcut 3 ders (cicd-nedir, github-actions, bulut-serverless) temel pipeline ve cloud kavramini veriyor ama pipeline guvenligi, quality gates, deployment stratejileri, IaC ve paketleme/dagitim tamamen eksik — senior icin CI/CD'nin 'guvenli quality gate' boyutu yok.

ADD 45-cicd/quality-gates-ve-guvenlik-adimlari.mdx | Pipeline'da kalite kapilari: ruff/mypy/coverage esigi + guvenlik adimlari Bandit (SAST), pip-audit (SCA), gitleaks (secret), Trivy (image) | Senior CI/CD'yi quality gate olarak kurar: test+lint+type+SAST+SCA basarisizsa deploy YOK; mevcut github-actions dersi sadece test calistiriyor.
ADD 45-cicd/pipeline-guvenligi-ve-oidc.mdx | Pipeline guvenligi (OWASP CI/CD): action sha pinleme, en az yetki GITHUB_TOKEN, fork PR riski, OIDC ile keysiz cloud erisimi, GitHub Secrets | Pipeline en cok saldiri alan yerlerden biri; OIDC keysiz erisim ve sha pinleme staff seviye pratiktir, critique'te vurgulanmis.
ADD 45-cicd/deployment-stratejileri.mdx | Deployment stratejileri: rolling, blue-green, canary, rollback mantigi, environment'lar ve manuel onay (approval) adimlari | Zero-downtime ve guvenli geri donus senior'i tanimlar; mevcut derslerde deploy 'tek seferde' varsayiliyor.
ADD 45-cicd/zero-downtime-migration.mdx | Zero-downtime DB migration (expand-contract) pratigi: Alembic, build/release/run ayrimi, CI/CD deploy akisiyla baglama | Critique 'onemli': schema degisikligini downtime'siz ve geri-alinabilir yapmak en riskli deployment adimi; teorik kalmamali.
ADD 45-cicd/paketleme-ve-dagitma.mdx | Artefakt spektrumu: wheel/sdist, pyproject.toml metadata, entry point/console script, semver, PyInstaller, Trusted Publishing (OIDC) ile PyPI yayini | Senior reproducible artefakt uretir; kutuphane/CLI yayini ve OIDC ile keysiz publish mevcut hicbir derste yok.
ADD 45-cicd/iac-terraform-tanitim.mdx | Infrastructure as Code: Terraform/Pulumi ile altyapiyi kod olarak yonetme, state, plan/apply, neden manuel tiklamadan kacinilir | Altyapiyi versiyonlu/tekrar-uretilebilir yonetmek modern platform pratiginin cekirdegi; mevcut cloud dersi IaC'ye girmiyor.
ADD 45-cicd/bulut-compute-secim-cercevesi.mdx | Compute secim cercevesi: VM vs managed container (Cloud Run/ECS) vs serverless karsilastirma, managed DB/object storage/queue, IAM, VPC/subnet, maliyet farkindaligi | Senior 'nerede kossun' kararini trafik/olcek/butce uzerinden verir; mevcut bulut-serverless dersi haritayi tam vermiyor.

PROJECT 45-cicd/proje-guvenli-pipeline.mdx | "Full Quality Gate Pipeline": test+lint+mypy+Bandit+pip-audit+gitleaks+Trivy+image-build+push iceren GitHub Actions workflow | Quality gates, pipeline guvenligi, image tarama ve OIDC'yi tek calisan pipeline'da birlestirir.
PROJECT 45-cicd/proje-canary-deploy.mdx | "Guvenli Deploy Akisi": canary/blue-green deploy + zero-downtime Alembic migration + otomatik rollback senaryosu | Deployment stratejileri, migration ve approval/rollback'i gercek bir release simulasyonunda baglar.

## 46-guvenlik

KAPSAM: Mevcut 3 ders (uygulama-guvenligi, observability, slo-alerting) saglam kavramsal cekirdek veriyor ama uygulama-guvenligi tek derse cok yuklu (injection turleri, supply-chain, secret zinciri ayrismamis), metrics/tracing/OpenTelemetry pratigi ve alerting/on-call derinligi eksik — senior icin guvenlik ve gozlemlenebilirligin uygulamali tarafi zayif.

ADD 46-guvenlik/injection-ve-girdi-dogrulama.mdx | Injection ailesi: SQLi ve parametreli sorgu, command injection (subprocess shell=True/shlex), path traversal, SSRF, ReDoS, deserialization (pickle/yaml.load) | Mevcut uygulama-guvenligi dersi bunlari topluca geciyor; her injection turunun savunmasi ayrica ogretici degere sahip.
ADD 46-guvenlik/supply-chain-guvenligi.mdx | Supply-chain: typosquatting, dependency confusion, lock+hash dogrulama, SCA (pip-audit/Safety), SAST (Bandit), SBOM, Dependabot/Renovate | Critique ve raw'da 'cogu kursun atladigi' alan; bagimlilik zinciri saldirilari 2026'da en hizli buyuyen tehdit.
ADD 46-guvenlik/secret-rotation-ve-runtime-injection.mdx | Secret yonetimi tam zinciri: env -> secret manager (Vault/AWS Secrets Manager/SOPS) -> rotation, runtime injection, gitleaks ile commit-oncesi tarama | Critique 'onemli': 'tanitim' yetersiz, somut rotation+injection akisi gerek; 43-linux'taki giris dersinin uzerine ileri katman.
ADD 46-guvenlik/sifre-hashleme-ve-pii.mdx | Sifre hashleme (bcrypt/argon2, neden asla plaintext), guvenli loglama ve log'a PII/secret/token maskeleme | Plaintext sifre ve log'a sizan token sirket bitiren ihlallerin klasik kaynagi; mevcut derslerde dagik kalmis.
ADD 46-guvenlik/metrics-ve-golden-signals.mdx | Metrics: counter/gauge/histogram, Prometheus modeli ve /metrics endpoint, golden signals (latency/traffic/errors/saturation), RED/USE | Mevcut observability dersi logging agirlikli; metrics olmadan saglik izlenemez, golden signals SLO'nun on kosulu.
ADD 46-guvenlik/distributed-tracing-opentelemetry.mdx | Distributed tracing: span/trace/context propagation, OpenTelemetry (vendor-bagimsiz), OTel Python auto-instrumentation, OTLP exporter, trace-log korelasyonu, Sentry | Mikroservis/async sistemde istek yolunu izlemek tracing ister; OTel mevcut hicbir derste pratik olarak yok.
ADD 46-guvenlik/alerting-ve-on-call.mdx | Alerting derinligi: symptom-based vs cause-based alarm, alert fatigue, on-call rotasyonu, runbook ve post-mortem kulturu | Critique 'onemli': mevcut slo-alerting 'ne zaman alarm'i veriyor ama on-call/runbook/post-mortem operasyonel kulturu eksik.

PROJECT 46-guvenlik/proje-guvenli-fastapi.mdx | "Default-Secure Servis": input validation + parametreli sorgu + argon2 hash + PII-maskeli log + pip-audit/Bandit taramasi gecen bir FastAPI servisi | Injection savunmasi, secret/hash ve supply-chain taramasini tek guvenli uygulamada birlestirir.
PROJECT 46-guvenlik/proje-gozlemlenebilir-servis.mdx | "Tam Gozlemlenebilir Servis": structured log + /metrics (Prometheus) + OTel trace + bir alert kurali, ardindan simule incident teshisi (log+trace+metric) | Logging, metrics, tracing ve alerting'i gercek bir incident senaryosunda uctan uca baglar.

---

NOT (faz capraz): Raw research'teki "Uctan Uca Uretim Deployment'i (Capstone)" tum I-devops parcalarini (paketleme+container+secret+CI/CD+observability+cloud) birlestiren bir bitirme projesidir; mevcut hicbir track'te karsiligi yok. Faz-sonu capstone olarak en mantikli yeri 45-cicd veya ayri bir kapanis dersidir:
PROJECT 45-cicd/proje-uctan-uca-deployment.mdx | "Production Capstone": FastAPI+Postgres+Redis+worker stack'ini multi-stage image + full CI/CD + observability + canary deploy ile canli, izlenen, guvenli servise donusturme | Faz I-devops'un tum track'lerini (Linux/uv, Docker, CI/CD, guvenlik, observability) tek gercek uretim sisteminde birlestirir.

I now have a complete picture. Based on the critique file (which explicitly maps these gaps to a "System Design + Resilience ayrı faz" — exactly this phase), the raw research, and the existing 3 system-design + 4 capstone lessons, here is my comprehensive gap analysis.

## 47-system-design

KAPSAM: Mevcut 3 ders (system-design-temeli: LB/CAP/consistency; olceklendirme: sharding/CDN/queue-leveling/capacity; resilience: circuit breaker/bulkhead/timeout/retry storm/backpressure) saglam bir temel kurar; ancak kritik.md'nin "EN BUYUK BOSLUK" dedigi staff-seviye distributed-data dayaniklilik, observability/SLO, pool sizing, K8s operasyonu ve API mimari katmani buyuk olcude eksik.

ADD 47-system-design/veri-tutarliligi-desenleri.mdx | Dagitik veri tutarliligi: outbox pattern, dual-write problemi, transactional messaging | kritik.md'de "distributed systems'in #1 veri-butunlugu tuzagi, HIC yok" denen ve DB+kuyruk tutarliligini garanti eden cekirdek staff konusu.
ADD 47-system-design/idempotency-ve-teslimat-garantileri.mdx | Idempotency, at-least-once vs exactly-once illuzyonu, idempotency-key + DB unique constraint/upsert | At-least-once gerceginin sistem geneline baglanmasi ve "exactly-once yoktur" kavrayisi senior dagitik dusunmenin temeli.
ADD 47-system-design/saga-ve-dagitik-islemler.mdx | Saga pattern, distributed transaction, 2PC alternatifleri, transaction siniri (consistency boundary) | Mikroservis denince ilk sorulan "transaction siniri" konusu tamamen eksik; aggregate sinir cizme staff refleksidir.
ADD 47-system-design/onbellek-mimarisi.mdx | Cache katmanlari (client/CDN/app/DB), cache-aside/read-through/write-through/write-behind, invalidation, cache stampede/thundering herd | "En zor problem cache invalidation" hicbir derste yok; cache stampede onleme ve katman secimi olcek mulakatinin merkezi.
ADD 47-system-design/baglanti-havuzu-ve-kaynak-sinirlari.mdx | Connection pool tukenmesi, pool sizing matematigi (pool_size x worker x replica), kaynak siniri/OOM | kritik.md'de "async blocking kadar yaygin production cokmesi, kritik" isaretli; pool sizing somut hesaplanmadan servis ayakta kalmaz.
ADD 47-system-design/slo-ve-error-budget.mdx | SLI/SLO/SLA, error budget, golden signals, alerting stratejisi (symptom vs cause), on-call/runbook | kritik.md "Staff'in reliability dilinin temeli, SLO/error budget yok, kritik"; "ne kadar hata kabul edilebilir" sorusunun cevabi.
ADD 47-system-design/observability-temeli.mdx | Structured logging, correlation/request ID, metrics (counter/gauge/histogram), distributed tracing, OpenTelemetry, cardinality patlamasi | Sistem tasariminin gozlem ayagi yok; trace-log-metric korelasyonu ve metric cardinality maliyeti olmadan dagitik sistem teshis edilemez.
ADD 47-system-design/api-gateway-ve-reverse-proxy.mdx | API gateway / reverse proxy (nginx/Envoy/Traefik) derinligi: L7 routing, upstream timeout, connection draining, request buffering, rate limit | nginx sadece "TLS termination" diye geciyor; staff L7 trafigi tasarlar — mikroservis girisi burasidir.
ADD 47-system-design/kubernetes-operasyon.mdx | K8s gercek operasyon: Deployment/Service, liveness/readiness probe, HPA, resource limit/request, OOMKilled, graceful shutdown (SIGTERM) | kritik.md "K8s'i genel bakistan cikar, gercek operasyon yap, kritik"; 2026 staff backend probe/HPA/OOMKilled okumak zorunda.
ADD 47-system-design/deployment-stratejileri.mdx | Zero-downtime deploy: rolling/blue-green/canary, otomatik rollback, expand-contract DB migration | Sifir kesinti deploy ve geriye uyumlu sema gocu (expand-contract) capstone'da uygulanacak ama hicbir yerde ogretilmiyor.
ADD 47-system-design/dagitik-rate-limiting.mdx | Dagitik rate limiting: token bucket/sliding window'un Redis + atomic (Lua) ile race-condition'siz uygulanmasi, distributed lock (Redlock) tuzaklari | Tek-makine token bucket var ama coklu instance'ta atomicity baglanmamis; olcekte rate limit bu yuzden bozulur.
ADD 47-system-design/cografi-dagitim-ve-failover.mdx | Multi-region, data locality, replikasyon/failover, RTO/RPO, disaster recovery | Yuksek erisilebilirlik icin bolge-arasi yedeklilik ve felaket kurtarma hedefleri (RTO/RPO) staff mimari kararidir.
ADD 47-system-design/olay-guudumlu-mimari.mdx | Event-driven mimari, mesaj kuyruklari (Kafka/RabbitMQ/SQS), pub/sub, event sourcing/CQRS tanitimi, dead-letter queue | Asenkron servis ayristirma (decoupling) ve event sourcing/CQRS modern dagitik sistemin omurgasi; mevcut derslerde sadece "queue leveling" var.
ADD 47-system-design/webhook-tasarimi.mdx | Webhook tasarimi: imzalama (signing/HMAC), retry, idempotent alici, replay koruma, event sirasi | Ucuncu-parti entegrasyonun temeli; guvenli ve tekrar-dayanikli webhook alici tasarlamak gercek-dunya staff isi.
ADD 47-system-design/coklu-kiraci-izolasyonu.mdx | Multi-tenancy izolasyonu, tenant veri ayrimi (shared/silo/bridge), policy engine (OPA) ile yetkilendirme | "En pahali SaaS guvenlik bug'i tenant izolasyonu" eksik; SaaS olceginde authorization mimarisi.

PROJECT 47-system-design/proje-url-kisaltici-tasarimi.mdx | URL kisaltici sistem tasarimi (klasik mulakat) | Kapasite tahmini + sharding (key dagilimi) + cache + load balancing + CDN tek bir uctan-uca tasarim dokumaninda birlestirir.
PROJECT 47-system-design/proje-dayanikli-istemci.mdx | Dayanikli dis-servis istemcisi (resilient API client) | Circuit breaker + timeout budget + exponential backoff+jitter + bulkhead + idempotency-key'i tek bir saf-Python istemci sinifinda birlestirir.
PROJECT 47-system-design/proje-mimari-karar-kaydi.mdx | Bir sistem icin ADR (Architecture Decision Record) + tasarim dokumani yazma | CAP secimi, tutarlilik modeli, SLO hedefi, deploy stratejisi ve trade-off gerekcelendirmesini yazili karar olarak sentezler.

## 48-capstone

KAPSAM: Mevcut 4 ders (capstone-nasil: secim/planlama/MVP; proje-backend: FastAPI+DB+auth+Docker+CI; proje-veri-ml: EDA+model+serving+drift; proje-uygulama: CLI+logging+paketleme) uc yolu iyi sablonlar; ancak proje secimini DOGRULAMA, teslim/sunum kalitesi, ve 47. fazin staff konseptlerini gercek bir uctan-uca sisteme baglayan "tum parcalari birlestir" capstone'u eksik.

ADD 48-capstone/proje-gereksinim-ve-kapsam.mdx | Gereksinim cikarma, kapsam belirleme, kullanici hikayesi, kabul kriteri, scope creep'ten kacinma | Plan sablonu var ama somut gereksinim->kabul kriteri donusumu yok; senior, kapsam kontroluyle projeyi bitirir.
ADD 48-capstone/proje-teslim-ve-sunum.mdx | Teslim kalitesi: README/dokuman, demo, mimari diyagram, ADR, portfolyo sunumu, "neden boyle yaptim" anlatimi | Capstone'un degeri gosterilebilirliktedir; karar gerekcelendirmesi ve sunum bir senior'i juniordan ayiran ciktidir.
ADD 48-capstone/proje-uretime-alma-checklisti.mdx | Production-readiness checklist: config/secret, health check, structured log/metrics, graceful shutdown, guvenlik (OWASP) gozden gecirme, yuk testi | "Localde calisiyor" ile "production-ready" arasindaki farki somut bir kontrol listesine cevirir; 47. fazi projeye baglar.
ADD 48-capstone/proje-mimari-uctan-uca.mdx | Uctan uca dagitik sistem capstone'u: FastAPI + Postgres + Redis + worker + outbox + observability + canary deploy | Raw research'teki "Production-Grade Backend Capstone"; mevcut proje-backend bunun temel halini sunar, bu ise 47. fazin resilience/SLO/outbox/deploy konularini gercek sistemde birlestiren ileri seviyedir.
ADD 48-capstone/proje-veri-pipeline.mdx | Veri muhendisligi capstone: idempotent ETL/ELT pipeline, partitioning, incremental load, backfill, orkestrasyon, veri kalitesi testi | Veri-ML yolu sadece model odakli; idempotent + tekrar-calistirilabilir pipeline (DE capstone) raw research'te ayri ve eksik bir kol.

PROJECT 48-capstone/proje-postmortem-yazimi.mdx | Bir incident senaryosu icin post-mortem (olay sonrasi analiz) yazma | log+trace+metric ile teshis + blameless post-mortem + runbook kulturunu birlestirir; 47. fazin observability/SLO bilgisini operasyonel ciktiya cevirir.
PROJECT 48-capstone/proje-yuk-testi-ve-darbogaz.mdx | Capstone servisine yuk testi (locust/k6) + darbogaz analizi | Kapasite tahmini + pool sizing + caching + profiling'i gercek olcum ve optimizasyon dongusunde birlestirir.

Not: Onerilen tum dosya adlari mevcut 7 dersle (system-design-temeli, olceklendirme, resilience, capstone-nasil, proje-backend, proje-veri-ml, proje-uygulama) cakismamaktadir. ADD listesindeki konular mevcut derslerde gecmeyen, kritik.md'nin acikca "kritik/onemli" isaretledigi staff-seviye bosluklara karsilik gelir; mevcut yuzeysel deginmeler (or. queue leveling vs tam event-driven mimari, tek-makine rate limit vs dagitik atomicity) ayri ders olarak derinlestirilmistir.