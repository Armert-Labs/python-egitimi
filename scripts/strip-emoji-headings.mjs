// scripts/strip-emoji-headings.mjs — MDX başlıklarındaki (## / ### ...) baştaki emojileri temizler.
// Sadece heading satırlarını, sadece BAŞTAKI emoji kümesini kaldırır; metni korur.
import { readFileSync, writeFileSync, globSync } from 'node:fs';

const files = globSync('src/content/docs/**/*.mdx');
// heading marker + baştaki emoji kümesi (emoji + ZWJ + variation selector + keycap) + boşluk
const RE = /^(#{2,6}[ \t]+)(?:[\p{Extended_Pictographic}‍️⃣]+[ \t]*)+/gmu;

let changed = 0, headings = 0;
for (const f of files) {
  const src = readFileSync(f, 'utf8');
  const out = src.replace(RE, (_m, marker) => { headings++; return marker; });
  if (out !== src) { writeFileSync(f, out); changed++; }
}
console.log(`Emoji temizlendi: ${changed} dosya, ${headings} başlık`);
