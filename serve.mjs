// serve.mjs — dist/'i COOP/COEP header'larıyla servis eder (SharedArrayBuffer için)
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';

const ROOT = join(process.cwd(), 'dist');
const PORT = Number(process.env.PORT) || 4321;
const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json', '.wasm': 'application/wasm',
  '.whl': 'application/octet-stream', '.zip': 'application/zip',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2',
  '.data': 'application/octet-stream', '.map': 'application/json',
};

const server = createServer(async (req, res) => {
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('Cross-Origin-Embedder-Policy', 'require-corp');
  try {
    let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (path.endsWith('/')) path += 'index.html';
    let file = join(ROOT, path);
    try { if ((await stat(file)).isDirectory()) file = join(file, 'index.html'); }
    catch { file = join(ROOT, path + '.html'); } // Starlight çıktı düzeni
    if (!file.startsWith(ROOT)) { res.statusCode = 403; res.end('Forbidden'); return; }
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
