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
