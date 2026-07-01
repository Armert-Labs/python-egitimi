// astro.config.mjs
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { generateSW } from 'workbox-build';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function pwaIntegration() {
  return {
    name: 'pwa-offline',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const distDir = fileURLToPath(dir);

        // Write manifest.webmanifest
        const manifest = {
          name: 'Python · Armert Labs',
          short_name: 'Python',
          description: 'Tarayıcıda çalışan, internetsiz, ücretsiz Türkçe Python eğitimi — Armert Labs',
          theme_color: '#070a11',
          background_color: '#070a11',
          display: 'standalone',
          start_url: '/',
          icons: [
            { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
            { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
            { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
          ],
        };
        await writeFile(
          path.join(distDir, 'manifest.webmanifest'),
          JSON.stringify(manifest, null, 2),
        );

        // Write registerSW.js (auto-register)
        const registerSW = `if('serviceWorker' in navigator){window.addEventListener('load',()=>{navigator.serviceWorker.register('/sw.js',{scope:'/'})})}`;
        await writeFile(path.join(distDir, 'registerSW.js'), registerSW);

        // Generate SW via workbox-build
        const { count, size } = await generateSW({
          globDirectory: distDir,
          // Çekirdek precache (HTML/CSS/JS + Pyodide çekirdeği). Ağır wheel'ler ve
          // JupyterLite precache DIŞINDA — ilk yükü hafif tutmak için runtime-cache'lenir.
          // HTML sayfalar precache DIŞINDA (682 sayfa ~100MB) — navigasyonla runtime-cache'lenir.
          // Çekirdek (JS/CSS/wasm/whl + Pyodide) precache'te → her cache'lenmiş sayfada hücreler offline koşar.
          globPatterns: [
            '**/*.{js,css,svg,png,ico,woff2,wasm,whl,json,mjs,webmanifest}',
            'assets/pyodide/python_stdlib.zip',
          ],
          // numpy+matplotlib+küçük deps precache'te (worker init'te yüklenir → offline temel garantisi);
          // ağır ML wheel'leri (pandas/scipy/sklearn/statsmodels ~28MB) ve JupyterLite runtime-cache.
          globIgnores: ['**/jupyterlite/**', '**/{pandas,scipy,scikit_learn,statsmodels}-*.whl'],
          maximumFileSizeToCacheInBytes: 12 * 1024 * 1024,
          swDest: path.join(distDir, 'sw.js'),
          sourcemap: false,
          // navigateFallback YOK: HTML precache dışında olduğu için navigasyonlar aşağıdaki
          // StaleWhileRevalidate 'pages' kuralıyla yönetilir (ziyaret edilen sayfa offline açılır).
          cleanupOutdatedCaches: true,
          clientsClaim: true,
          skipWaiting: true,
          // Ağır/seyrek varlıklar ilk kullanımda (yerelden) cache'lenir → offline korunur.
          runtimeCaching: [
            {
              // HTML sayfalar: ilk ziyarette cache'lenir, sonra offline açılır (taze tutmak için SWR).
              urlPattern: ({ request }) => request.mode === 'navigate' || request.destination === 'document',
              handler: 'StaleWhileRevalidate',
              options: { cacheName: 'pages', expiration: { maxEntries: 1000, maxAgeSeconds: 60 * 60 * 24 * 365 }, cacheableResponse: { statuses: [0, 200] } },
            },
            {
              urlPattern: ({ url }) => url.pathname.startsWith('/assets/pyodide/') && url.pathname.endsWith('.whl'),
              handler: 'CacheFirst',
              options: { cacheName: 'pyodide-wheels', expiration: { maxEntries: 50, maxAgeSeconds: 60 * 60 * 24 * 365 }, cacheableResponse: { statuses: [0, 200] } },
            },
            {
              urlPattern: ({ url }) => url.pathname.startsWith('/jupyterlite/'),
              handler: 'CacheFirst',
              options: { cacheName: 'jupyterlite', expiration: { maxEntries: 800, maxAgeSeconds: 60 * 60 * 24 * 365 }, cacheableResponse: { statuses: [0, 200] } },
            },
          ],
        });
        console.log(`[pwa] SW generated: ${count} files precached (${(size / 1024 / 1024).toFixed(1)} MB)`);
      },
    },
  };
}

export default defineConfig({
  output: 'static',
  site: 'https://python.armert.com.tr',
  integrations: [
    starlight({
      title: 'Python · Armert Labs',
      defaultLocale: 'root',
      locales: {
        root: { label: 'Türkçe', lang: 'tr' },
      },
      pagefind: true,
      components: {
        SiteTitle: './src/components/starlight/SiteTitle.astro',
        Hero: './src/components/starlight/Hero.astro',
        Footer: './src/components/starlight/Footer.astro',
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/MertcanMert' },
        { icon: 'external', label: 'Armert', href: 'https://armert.com.tr' },
      ],
      customCss: ['./src/styles/pyog.css'],
      sidebar: [
        { label: 'Başlangıç', items: [{ autogenerate: { directory: '01-baslangic' } }] },
        { label: 'Temeller', items: [{ autogenerate: { directory: '02-temeller' } }] },
        { label: 'Veri Yapıları', items: [{ autogenerate: { directory: '03-veri-yapilari' } }] },
        { label: 'Kontrol Akışı', items: [{ autogenerate: { directory: '04-kontrol-akisi' } }] },
        { label: 'Fonksiyonlar', items: [{ autogenerate: { directory: '05-fonksiyonlar' } }] },
        { label: 'Hata Yönetimi', items: [{ autogenerate: { directory: '06-hata-yonetimi' } }] },
        { label: 'Modüller & Ortam', items: [{ autogenerate: { directory: '07-moduller' } }] },
        { label: 'Dosyalar & Veri', items: [{ autogenerate: { directory: '08-dosyalar' } }] },
        { label: 'OOP Temelleri', items: [{ autogenerate: { directory: '09-oop' } }] },
        { label: 'Pythonic & Fonksiyonel', items: [{ autogenerate: { directory: '10-pythonic' } }] },
        { label: 'Decorators & Closures', items: [{ autogenerate: { directory: '11-decorators' } }] },
        { label: 'Python Veri Modeli', items: [{ autogenerate: { directory: '12-veri-modeli' } }] },
        { label: 'İleri Tipleme', items: [{ autogenerate: { directory: '13-ileri-tipleme' } }] },
        { label: 'Stdlib Ustalığı', items: [{ autogenerate: { directory: '14-stdlib' } }] },
        { label: 'CS Temelleri', items: [{ autogenerate: { directory: '15-cs-temelleri' } }] },
        { label: 'SQL & Veritabanı', items: [{ autogenerate: { directory: '16-sql' } }] },
        { label: 'NumPy', items: [{ autogenerate: { directory: '17-numpy' } }] },
        { label: 'pandas', items: [{ autogenerate: { directory: '18-pandas' } }] },
        { label: 'İstatistik & Olasılık', items: [{ autogenerate: { directory: '19-istatistik' } }] },
        { label: 'Görselleştirme & EDA', items: [{ autogenerate: { directory: '20-gorsellestirme' } }] },
        { label: 'ML Temelleri', items: [{ autogenerate: { directory: '21-ml-temelleri' } }] },
        { label: 'ML Algoritmaları', items: [{ autogenerate: { directory: '22-ml-algoritmalar' } }] },
        { label: 'Derin Öğrenme & NLP', items: [{ autogenerate: { directory: '23-derin-ogrenme' } }] },
        { label: 'LLM & RAG', items: [{ autogenerate: { directory: '24-llm-rag' } }] },
        { label: 'MLOps & Üretim', items: [{ autogenerate: { directory: '25-mlops' } }] },
        { label: 'Test Disiplini', items: [{ autogenerate: { directory: '26-test' } }] },
        { label: 'Git & Sürüm Kontrolü', items: [{ autogenerate: { directory: '27-git' } }] },
        { label: 'Modern Tooling', items: [{ autogenerate: { directory: '28-tooling' } }] },
        { label: 'Temiz Kod & Tasarım', items: [{ autogenerate: { directory: '29-temiz-kod' } }] },
        { label: 'Hata Ayıklama & Gözlem', items: [{ autogenerate: { directory: '30-debugging' } }] },
        { label: 'Eşzamanlılık Temelleri', items: [{ autogenerate: { directory: '31-eszamanlilik' } }] },
        { label: 'Paralellik (Thread & Process)', items: [{ autogenerate: { directory: '32-paralellik' } }] },
        { label: 'async / await', items: [{ autogenerate: { directory: '33-async' } }] },
        { label: 'Performans', items: [{ autogenerate: { directory: '34-performans' } }] },
        { label: 'HTTP & REST', items: [{ autogenerate: { directory: '35-http-rest' } }] },
        { label: 'FastAPI', items: [{ autogenerate: { directory: '36-fastapi' } }] },
        { label: 'Flask & Django', items: [{ autogenerate: { directory: '37-flask-django' } }] },
        { label: 'Veri Katmanı (ORM)', items: [{ autogenerate: { directory: '38-orm' } }] },
        { label: 'İleri Backend', items: [{ autogenerate: { directory: '39-ileri-backend' } }] },
        { label: 'NoSQL & Veri Mühendisliği', items: [{ autogenerate: { directory: '40-veri-muhendisligi' } }] },
        { label: 'Masaüstü GUI', items: [{ autogenerate: { directory: '41-gui' } }] },
        { label: 'Otomasyon & Scraping', items: [{ autogenerate: { directory: '42-otomasyon' } }] },
        { label: 'Linux & Ortam', items: [{ autogenerate: { directory: '43-linux' } }] },
        { label: 'Docker', items: [{ autogenerate: { directory: '44-docker' } }] },
        { label: 'CI/CD & Bulut', items: [{ autogenerate: { directory: '45-cicd' } }] },
        { label: 'Güvenlik & Gözlem', items: [{ autogenerate: { directory: '46-guvenlik' } }] },
        { label: 'Sistem Tasarımı', items: [{ autogenerate: { directory: '47-system-design' } }] },
        { label: 'Capstone Projeler', items: [{ autogenerate: { directory: '48-capstone' } }] },
        // Faz 3 — Mekatronik & Robotik
        { label: 'SciPy: Mühendislik Hesabı', items: [{ autogenerate: { directory: '49-scipy-muhendislik' } }] },
        { label: 'Görüntü İşleme (OpenCV)', items: [{ autogenerate: { directory: '50-goruntu-isleme' } }] },
        { label: 'Seri Haberleşme (pyserial)', items: [{ autogenerate: { directory: '51-seri-haberlesme' } }] },
        { label: 'Kontrol Sistemleri', items: [{ autogenerate: { directory: '52-kontrol-sistemleri' } }] },
        { label: 'Robotik (ROS 2 / rclpy)', items: [{ autogenerate: { directory: '53-robotik-ros2' } }] },
      ],
      head: [
        // Koyu varsayılan: ilk ziyarette tema seçilmemişse 'dark'. Dönen kullanıcının tercihi korunur.
        { tag: 'script', content: `try{if(!localStorage.getItem('starlight-theme')){localStorage.setItem('starlight-theme','dark');document.documentElement.dataset.theme='dark'}}catch(e){}` },
        { tag: 'link', attrs: { rel: 'manifest', href: '/manifest.webmanifest' } },
        { tag: 'meta', attrs: { name: 'theme-color', content: '#070a11' } },
        { tag: 'meta', attrs: { name: 'author', content: 'Armert Labs · Mertcan Mert' } },
        { tag: 'meta', attrs: { name: 'keywords', content: 'Python öğren, Python eğitimi, tarayıcıda Python, Türkçe Python, ücretsiz Python kursu, interaktif Python, Pyodide, Armert Labs, sıfırdan Python, veri bilimi, makine öğrenmesi, mekatronik' } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/pwa-192x192.png' } },
        { tag: 'link', attrs: { rel: 'alternate', hreflang: 'tr', href: 'https://python.armert.com.tr/' } },
        { tag: 'link', attrs: { rel: 'alternate', hreflang: 'x-default', href: 'https://python.armert.com.tr/' } },
        // OpenGraph / Twitter (Starlight og:title/description/url'i otomatik üretir; görsel + site adı + kart tipini ekliyoruz)
        { tag: 'meta', attrs: { property: 'og:site_name', content: 'Python · Armert Labs' } },
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://python.armert.com.tr/og.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://python.armert.com.tr/og.png' } },
        // Structured data — eğitim sitesi + organizasyon (SEO zengin sonuç)
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          content: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'EducationalOrganization',
                '@id': 'https://python.armert.com.tr/#org',
                name: 'Armert Labs',
                url: 'https://armert.com.tr',
                logo: 'https://python.armert.com.tr/logo.svg',
                sameAs: ['https://github.com/MertcanMert'],
              },
              {
                '@type': 'WebSite',
                '@id': 'https://python.armert.com.tr/#website',
                url: 'https://python.armert.com.tr/',
                name: 'Python · Armert Labs',
                inLanguage: 'tr-TR',
                description: 'Sıfırdan ileri seviyeye, tamamen tarayıcıda çalışan, internetsiz ve ücretsiz Türkçe Python eğitimi.',
                publisher: { '@id': 'https://python.armert.com.tr/#org' },
              },
              {
                '@type': 'Course',
                name: 'Sıfırdan İleri Seviye Python (Türkçe)',
                description: 'Python temelleri, veri bilimi, makine öğrenmesi, yazılım mühendisliği ve mekatronik/robotik dahil 53 modül, 743 interaktif ders. Tarayıcıda çalışır, kurulum gerektirmez.',
                inLanguage: 'tr-TR',
                url: 'https://python.armert.com.tr/',
                provider: { '@id': 'https://python.armert.com.tr/#org' },
                isAccessibleForFree: true,
                offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY', category: 'Free' },
              },
            ],
          }),
        },
        { tag: 'script', content: `if('serviceWorker' in navigator){window.addEventListener('load',()=>{navigator.serviceWorker.register('/sw.js',{scope:'/'})})}` },
      ],
    }),
    pwaIntegration(),
  ],
  vite: {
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
