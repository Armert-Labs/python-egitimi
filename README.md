<div align="center">

<img src="public/logo.svg" alt="Armert Labs" width="72" />

# Python · by Armert Labs

**Sıfırdan ileri seviyeye, tamamen tarayıcıda çalışan, internetsiz ve ücretsiz Türkçe Python eğitimi.**

Kurulum yok, sunucu yok, hesap yok — kodu yazıp doğrudan tarayıcında çalıştırırsın.

[![Canlı](https://img.shields.io/badge/canl%C4%B1-python.armert.com.tr-0158f8?style=flat-square)](https://python.armert.com.tr)
[![Lisans](https://img.shields.io/badge/lisans-MIT-46d39a?style=flat-square)](LICENSE)
[![Astro](https://img.shields.io/badge/Astro-Starlight-fd6101?style=flat-square)](https://starlight.astro.build)
[![Pyodide](https://img.shields.io/badge/Pyodide-314.0.0-01c5ec?style=flat-square)](https://pyodide.org)

### 🔗 [python.armert.com.tr](https://python.armert.com.tr)

<img src="public/og.png" alt="Python · Armert Labs" width="640" />

</div>

---

## Nedir?

**Python · by Armert Labs**, hiç bilmeyenleri sıfırdan alıp **senior/mekatronik mühendisi** seviyesine taşıyan, kitap-tarzı bir öğrenme platformudur. Her ders **çalıştırılabilir kod hücreleri** ve **otomatik kontrollü alıştırmalar** içerir — Python tarayıcıda (WebAssembly / [Pyodide](https://pyodide.org)) koşar, hiçbir şey sunucuya gitmez.

- ⚡ **%100 tarayıcıda** — kurulum/backend yok, kod yerelde çalışır
- 📡 **İnternetsiz** — PWA olarak yüklenir, offline çalışır (Service Worker)
- 🎯 **Çalıştırılabilir + otomatik puanlanan** — video izlemek yerine kendin dener, anında sonucunu görürsün
- 🧭 **Mekatronik mühendisi merceği** — her kavram sensör/motor/PID/UART/ROS gibi somut mühendislik senaryolarına bağlanır
- 📈 **İlerleme takibi** — ders tamamlama, tarayıcıda saklanır (hesap gerekmez)
- 🇹🇷 **Türkçe** — çocuğa anlatır gibi sade, teknik terim parantez içi açıklamalı

## Müfredat — 53 modül · 743 ders

| Faz | Modül | Konu |
|---|---|---|
| **1** | 1–15 | Temeller & Dil Derinliği — değişkenden OOP'a, hata yönetimi, Pythonic idiyomlar, stdlib, CS temelleri |
| **2** | 16–25 | Veri Bilimi & ML — SQL, NumPy, pandas, istatistik, görselleştirme, scikit-learn, derin öğrenme, LLM/RAG, MLOps |
| **3** | 26–48 | Yazılım Mühendisliği — test, git, async, backend (FastAPI/Django), ORM, Docker, güvenlik, sistem tasarımı |
| **4** | 49–53 | **Mekatronik & Robotik** — SciPy (sinyal/kontrol), OpenCV, pyserial, kontrol sistemleri, ROS 2 (rclpy) |

Veri bilimi yığını (NumPy/SciPy/pandas/scikit-learn/matplotlib/statsmodels) offline bundle'da → **ML ve mühendislik hücreleri tarayıcıda canlı koşar**. Web sunucu/GUI/donanım gerektiren konular statik kod + "Pro Mod" (yerel `uv` kurulumu) notuyla verilir.

## Teknoloji

| Katman | Araç |
|---|---|
| Site | [Astro](https://astro.build) + [Starlight](https://starlight.astro.build) (statik, TR i18n, Pagefind arama) |
| Python runtime | [Pyodide 314](https://pyodide.org) — özel Web Worker (hücre + grader aynı runtime), self-host (CDN yok) |
| Editör | [CodeMirror 6](https://codemirror.net) (Python, One Dark) |
| Serbest pratik | [JupyterLite](https://jupyterlite.readthedocs.io) (gömülü iframe) |
| Offline | [Workbox](https://developer.chrome.com/docs/workbox) PWA (precache + runtime-cache) |
| Font | Space Grotesk + Inter + JetBrains Mono (self-host, `@fontsource`) |

## Hızlı Başlangıç

```bash
git clone https://github.com/Armert-Labs/python-egitimi.git
cd python-egitimi

npm install        # bağımlılıklar + Pyodide/wheel'leri self-host için indirir (postinstall, sha256 doğrulamalı)
npm run start      # build eder + COOP/COEP başlıklı sunucu başlatır
```

Uygulama **http://localhost:4321** adresinde açılır.

> **Gereksinimler:** Node.js 18+ ve [`uv`](https://docs.astral.sh/uv/) (JupyterLite build adımı için). `uv` yoksa JupyterLite atlanır, gerisi çalışır.

### Neden özel sunucu (COOP/COEP)?

Pyodide worker'ı `SharedArrayBuffer` kullanır; bu yalnızca **cross-origin isolated** sayfada çalışır. `serve.mjs` gerekli `Cross-Origin-Opener-Policy` / `Cross-Origin-Embedder-Policy` başlıklarını ekler. `npm run dev` bu başlıkları eklemez → interaktif hücreler yalnızca `npm run start` ile çalışır.

## Deploy

Statik çıktı (`dist/`) herhangi bir statik host'ta yayınlanır. **Kritik:** host, güvenlik başlıklarını (özellikle COOP/COEP) sunmalıdır — [`public/_headers`](public/_headers) bunları içerir.

| Host | Başlık kaynağı |
|---|---|
| **Netlify / Cloudflare Pages** | `public/_headers` otomatik okunur ✅ |
| **Vercel** | `vercel.json` → `headers` alanına aynı başlıkları ekleyin |
| **nginx / Apache** | `add_header` ile `public/_headers` içindeki başlıkları tanımlayın |

Başlık seti: `Cross-Origin-Opener-Policy`, `Cross-Origin-Embedder-Policy`, Pyodide-uyumlu `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors`.

```bash
npm run build      # → dist/ (statik site + Service Worker + _headers)
```

## Proje Yapısı

```
src/
  content/docs/       # 743 ders (.mdx) — 53 modül
  components/         # PyCell, Exercise, Callout + Starlight override'ları (SiteTitle, Hero, Footer)
  runtime/            # Pyodide Web Worker, grader, TR hata çevirisi
  stores/             # ilerleme (localStorage) + exercise (IndexedDB)
  styles/pyog.css     # tema (Armert tasarım dili) + bileşen stilleri
scripts/              # pyodide fetch (hash-doğrulamalı), jupyterlite build, içerik araçları
public/_headers       # üretim güvenlik başlıkları
serve.mjs             # COOP/COEP + güvenlik başlıklı statik sunucu
astro.config.mjs      # Starlight + sidebar + PWA (Workbox) + SEO
```

## Güvenlik

Çok-boyutlu güvenlik denetiminden geçti (statik site tehdit modeli): **0 kritik/yüksek/orta bulgu**. Kod çıktısı `textContent` + data-URI ile güvenli render edilir, secret yok, bağımlılıklar temiz (`npm audit` 0 açık), Pyodide-uyumlu CSP tarayıcıda doğrulandı. Detaylar: [`public/_headers`](public/_headers) + [`serve.mjs`](serve.mjs).

## Komutlar

| Komut | Açıklama |
|---|---|
| `npm install` | Bağımlılıklar + Pyodide/wheel indirme (sha256 doğrulamalı) |
| `npm run start` | Build + COOP/COEP sunucusu |
| `npm run build` | Yalnızca statik build (`dist/`) |
| `npm test` | Vitest birim testleri |
| `npm run test:e2e` | Playwright uçtan-uca testler |

## Katkı

Katkılar hoş karşılanır. Bir ders eklemek/düzeltmek için: içerik `src/content/docs/<modül>/<ders>.mdx` altındadır; her ders sabit pedagojik iskeleti izler (Hedef → Sezgi → Kavram → Örnek → Adım Adım → Sık Hatalar → Alıştırma → Özet). PR açmadan önce `npm test` çalıştırın.

## Lisans

[MIT](LICENSE) © 2026 [Armert Labs](https://armert.com.tr) (Mertcan Mert)

<div align="center">

**[Armert Labs](https://armert.com.tr)** · [python.armert.com.tr](https://python.armert.com.tr)

</div>
