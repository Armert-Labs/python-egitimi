// scripts/fetch-pyodide.mjs — pyodide dağıtımını public/assets/pyodide'e kopyalar
import { cp, mkdir, readFile } from 'node:fs/promises';
import { createWriteStream, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { get as httpsGet } from 'node:https';
import { get as httpGet } from 'node:http';

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, '..', 'node_modules', 'pyodide');
const dst = join(root, '..', 'public', 'assets', 'pyodide');

// Worker'ın ihtiyaç duyduğu çekirdek dosyalar + wheel'ler
const core = [
  'pyodide.mjs', 'pyodide.asm.mjs', 'pyodide.asm.wasm',
  'python_stdlib.zip', 'pyodide-lock.json',
];

await mkdir(dst, { recursive: true });

let copiedCore = 0;
for (const f of core) {
  const srcFile = join(src, f);
  if (existsSync(srcFile)) {
    await cp(srcFile, join(dst, f));
    copiedCore++;
  } else {
    console.warn(`  Uyarı: ${f} bulunamadı, atlanıyor.`);
  }
}

// Faz 0 paketleri: numpy + matplotlib + bağımlılıkları (.whl)
// Wheel'ler 314.0.0 npm paketine dahil değil; lockfile'dan URL'leri çekip indiriyoruz
const lockData = JSON.parse(await readFile(join(dst, 'pyodide-lock.json'), 'utf8'));
const packages = lockData.packages ?? {};

// Kök paketler — bağımlılıkları (depends) lockfile'dan transitif olarak çözülür.
// Veri bilimi + ML yığını: numpy/pandas/scipy/scikit-learn/matplotlib/statsmodels.
const ROOTS = ['numpy', 'matplotlib', 'pandas', 'scipy', 'scikit-learn', 'statsmodels'];

const lc = (s) => s.toLowerCase();
const keyOf = (name) => Object.keys(packages).find((k) => lc(k) === lc(name));
const want = new Set();
const queue = [...ROOTS];
while (queue.length) {
  const key = keyOf(queue.pop());
  if (!key || want.has(key)) continue;
  want.add(key);
  for (const dep of packages[key].depends ?? []) queue.push(dep);
}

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
const wheelEntries = [...want]
  .map((k) => [k, packages[k]])
  .filter(([, p]) => p?.file_name?.endsWith('.whl'));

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
