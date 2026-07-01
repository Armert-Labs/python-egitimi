// serve.mjs — dist/'i COOP/COEP header'larıyla servis eder (SharedArrayBuffer için)
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, relative, isAbsolute } from 'node:path';

const ROOT = join(process.cwd(), 'dist');
const PORT = Number(process.env.PORT) || 4321;
const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json', '.wasm': 'application/wasm',
  '.whl': 'application/octet-stream', '.zip': 'application/zip',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2',
  '.data': 'application/octet-stream', '.map': 'application/json',
};

// Güvenlik başlıkları — public/_headers ile aynı (üretim paritesinde test için).
// CSP Pyodide (WASM) + Starlight inline-script + self-host varlıklara göre ayarlı.
const SECURITY_HEADERS = {
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Embedder-Policy': 'require-corp',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'geolocation=(), microphone=(), camera=(), usb=(), payment=()',
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self' 'wasm-unsafe-eval' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self' data:",
    "connect-src 'self'",
    "worker-src 'self' blob:",
    "child-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'",
    "manifest-src 'self'",
  ].join('; '),
};

const server = createServer(async (req, res) => {
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) res.setHeader(k, v);
  try {
    let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (path.endsWith('/')) path += 'index.html';
    let file = join(ROOT, path);
    try { if ((await stat(file)).isDirectory()) file = join(file, 'index.html'); }
    catch { file = join(ROOT, path + '.html'); } // Starlight çıktı düzeni
    // Path traversal koruması: ROOT dışına çıkan yolları reddet (ayraç-güvenli)
    const rel = relative(ROOT, file);
    if (rel.startsWith('..') || isAbsolute(rel)) { res.statusCode = 403; res.end('Forbidden'); return; }
    const body = await readFile(file);
    res.setHeader('Content-Type', MIME[extname(file)] ?? 'application/octet-stream');
    res.end(body);
  } catch {
    res.statusCode = 404;
    try { res.end(await readFile(join(ROOT, '404.html'))); } catch { res.end('404'); }
  }
});

server.listen(PORT, () => console.log(`http://localhost:${PORT} (COOP/COEP açık)`));
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\n⚠️  Port ${PORT} zaten kullanımda — başka bir 'npm run serve' veya Playwright sunucusu çalışıyor olabilir.`);
    console.error(`   Çözüm: o süreci kapat  →  lsof -ti tcp:${PORT} | xargs kill`);
    console.error(`   ya da farklı port kullan  →  PORT=4322 npm run serve\n`);
    process.exit(1);
  }
  throw err;
});
