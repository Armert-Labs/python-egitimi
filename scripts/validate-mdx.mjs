// scripts/validate-mdx.mjs — verilen track dizinlerindeki .mdx dosyalarini
// @mdx-js/mdx ile (frontmatter cikarilarak) derleyip GERCEK hatalari raporlar.
// Build'i kirmadan once tam satir:sutun + sebep verir.
// Kullanim: node scripts/validate-mdx.mjs <dir1> <dir2> ...  (bos ise tum tracks)
import { readFileSync, globSync } from 'node:fs';
import { compile } from '@mdx-js/mdx';

const dirs = process.argv.slice(2);
const patterns = dirs.length
  ? dirs.map((d) => `src/content/docs/${d}/*.mdx`)
  : ['src/content/docs/*/*.mdx'];
const files = patterns.flatMap((p) => globSync(p)).sort();

function stripFrontmatter(txt) {
  // Bastaki --- ... --- YAML blogunu (MDX gormez) ayni satir sayisiyla bosa cevir
  const m = /^---\n[\s\S]*?\n---\n/.exec(txt);
  if (!m) return txt;
  const blank = m[0].replace(/[^\n]/g, '');
  return blank + txt.slice(m[0].length);
}

let bad = 0;
for (const f of files) {
  const src = stripFrontmatter(readFileSync(f, 'utf8'));
  try { await compile(src, { jsx: true }); }
  catch (e) {
    bad++;
    console.log(`KIRIK ${f}:${e.line ?? '?'}:${e.column ?? '?'} — ${(e.reason || e.message || '').slice(0, 90)}`);
    const lines = readFileSync(f, 'utf8').split('\n');
    if (e.line) console.log(`   > ${(lines[e.line - 1] || '').trim().slice(0, 100)}`);
  }
}
console.log(bad ? `\n${bad} dosya KIRIK` : `\n✓ ${files.length} dosya temiz`);
process.exit(bad ? 1 : 0);
