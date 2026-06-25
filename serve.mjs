// serve.mjs — dist/'i COOP/COEP header'larıyla servis eder (SharedArrayBuffer için)
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';

const ROOT = join(process.cwd(), 'dist');
const PORT = 4321;
const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json', '.wasm': 'application/wasm',
  '.whl': 'application/octet-stream', '.zip': 'application/zip',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2',
  '.data': 'application/octet-stream', '.map': 'application/json',
};

createServer(async (req, res) => {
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
}).listen(PORT, () => console.log(`http://localhost:${PORT} (COOP/COEP açık)`));
