// scripts/cell-guard.mjs — zenginleştirme sırasında çalışan kodun korunduğunu garanti eder.
// PyCell/Exercise prop'larındaki ({code|starterCode|tests|solution|hintOnFail}={`...`}) backtick
// içeriğini çıkarır. snapshot: dosya->kod-string[] JSON üretir. verify: her kod string'i hâlâ
// dosyada aynen var mı kontrol eder (kaybolan/değişen = bozulmuş hücre).
// Kullanım:
//   node scripts/cell-guard.mjs snapshot <out.json> <dir...>
//   node scripts/cell-guard.mjs verify   <snap.json> <dir...>
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const [, , mode, jsonPath, ...dirs] = process.argv;
const ROOT = process.cwd();
const DOCS = join(ROOT, 'src/content/docs');
const PROPS = ['code', 'starterCode', 'tests', 'solution', 'hintOnFail'];

function lessonFiles(dir) {
  try { return readdirSync(join(DOCS, dir)).filter((f) => f.endsWith('.mdx')).map((f) => dir + '/' + f); }
  catch { return []; }
}

// PROP={` ... `} içindeki ham metni çıkar (en yakın `} ile biten). Basit ama yeterli tarayıcı.
function extractCells(txt) {
  const out = [];
  for (const prop of PROPS) {
    let i = 0;
    const needle = prop + '={`';
    while ((i = txt.indexOf(needle, i)) !== -1) {
      const start = i + needle.length;
      const end = txt.indexOf('`}', start);
      if (end === -1) break;
      out.push(txt.slice(start, end));
      i = end + 2;
    }
  }
  return out;
}

const files = dirs.flatMap(lessonFiles);

if (mode === 'snapshot') {
  const snap = {};
  for (const f of files) snap[f] = extractCells(readFileSync(join(DOCS, f), 'utf8'));
  writeFileSync(jsonPath, JSON.stringify(snap));
  const total = Object.values(snap).reduce((s, a) => s + a.length, 0);
  console.log('snapshot:', files.length, 'dosya,', total, 'kod bloğu ->', jsonPath);
} else if (mode === 'verify') {
  const snap = JSON.parse(readFileSync(jsonPath, 'utf8'));
  let bad = 0, missing = 0;
  for (const [f, cells] of Object.entries(snap)) {
    if (!existsSync(join(DOCS, f))) { console.log('SILINMIŞ:', f); bad++; continue; }
    const txt = readFileSync(join(DOCS, f), 'utf8');
    const lost = cells.filter((c) => !txt.includes(c));
    if (lost.length) { console.log(`BOZULMUŞ ${f}: ${lost.length}/${cells.length} kod bloğu kayıp/değişti`); bad++; missing += lost.length; }
  }
  console.log(bad ? `\n${bad} dosyada kod korunmadı (${missing} blok)` : `\n✓ tüm kod blokları korundu (${files.length} dosya)`);
  process.exit(bad ? 1 : 0);
} else {
  console.log('mod: snapshot | verify');
  process.exit(2);
}
