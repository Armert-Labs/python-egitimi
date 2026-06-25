// scripts/fetch-pyodide.mjs — pyodide dağıtımını public/assets/pyodide'e kopyalar
import { cp, mkdir, readdir, writeFile } from 'node:fs/promises';
import { createWriteStream, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, '..', 'node_modules', 'pyodide');
const dst = join(root, '..', 'public', 'assets', 'pyodide');

// Worker'ın ihtiyaç duyduğu çekirdek dosyalar + wheel'ler
const core = [
  'pyodide.mjs', 'pyodide.asm.js', 'pyodide.asm.wasm',
  'python_stdlib.zip', 'pyodide-lock.json',
];

// pyodide.asm.mjs → pyodide.asm.js olarak da deniyoruz (314.x'te asm.js yoksa asm.mjs kullan)
const coreAliases = { 'pyodide.asm.js': 'pyodide.asm.mjs' };

await mkdir(dst, { recursive: true });

let copiedCore = 0;
for (const f of core) {
  const srcFile = join(src, f);
  const fallback = coreAliases[f] ? join(src, coreAliases[f]) : null;
  if (existsSync(srcFile)) {
    await cp(srcFile, join(dst, f));
    copiedCore++;
  } else if (fallback && existsSync(fallback)) {
    // Copy with original name so runtime finds it
    await cp(fallback, join(dst, f));
    copiedCore++;
  } else {
    console.warn(`  Uyarı: ${f} bulunamadı, atlanıyor.`);
  }
}

// Faz 0 paketleri: numpy + matplotlib + bağımlılıkları (.whl)
// Wheel'ler 314.0.0 npm paketine dahil değil; lockfile'dan URL'leri çekip indiriyoruz
import { readFile } from 'node:fs/promises';
import { get as httpsGet } from 'node:https';
import { get as httpGet } from 'node:http';

const lockData = JSON.parse(await readFile(join(dst, 'pyodide-lock.json'), 'utf8'));
const packages = lockData.packages ?? {};

const WANTED_RE = /^(numpy|matplotlib|contourpy|cycler|fonttools|kiwisolver|packaging|pillow|pyparsing|python[-_]dateutil|pytz|six)$/;

// CDN base for 314.0.0 wheels
const CDN_BASE = 'https://cdn.jsdelivr.net/pyodide/v314.0.0/full';

function download(url, destPath) {
  return new Promise((resolve, reject) => {
    const getter = url.startsWith('https') ? httpsGet : httpGet;
    const file = createWriteStream(destPath);
    getter(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        file.close();
        return download(res.headers.location, destPath).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        file.close();
        return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
      }
      res.pipe(file);
      file.on('finish', () => file.close(resolve));
      file.on('error', reject);
    }).on('error', reject);
  });
}

let downloadedWheels = 0;
const wheelEntries = Object.entries(packages).filter(([name]) => WANTED_RE.test(name));

for (const [name, pkg] of wheelEntries) {
  const fileName = pkg.file_name;
  if (!fileName) continue;
  const destFile = join(dst, fileName);
  if (existsSync(destFile)) {
    console.log(`  Zaten var: ${fileName}`);
    downloadedWheels++;
    continue;
  }
  const url = `${CDN_BASE}/${fileName}`;
  process.stdout.write(`  İndiriliyor: ${fileName} ... `);
  try {
    await download(url, destFile);
    process.stdout.write('OK\n');
    downloadedWheels++;
  } catch (err) {
    process.stdout.write(`HATA: ${err.message}\n`);
  }
}

console.log(`Kopyalandı: ${copiedCore} çekirdek + ${downloadedWheels} wheel → ${dst}`);
