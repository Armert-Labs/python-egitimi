// scripts/gen-backfill.mjs — gap.json'daki AMA diskte OLMAYAN dersleri tespit edip
// yalnizca eksikleri author eden bir backfill workflow uretir (track basina 1 agent).
// Kullanim: node scripts/gen-backfill.mjs <out.js> <dir1> <dir2> ...  (bos => tum tracks taranir)
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const [, , outPath, ...argDirs] = process.argv;
const ROOT = process.cwd();
const DOCS = join(ROOT, 'src/content/docs');
const gap = JSON.parse(readFileSync(join(ROOT, '.superpowers/sdd/gap.json'), 'utf8'));
const LABELS = JSON.parse(readFileSync(join(ROOT, '.superpowers/sdd/track-labels.json'), 'utf8'));

const dirs = argDirs.length ? argDirs : Object.keys(gap);

function existingLessons(dir) {
  let files;
  try { files = readdirSync(join(DOCS, dir)).filter((f) => f.endsWith('.mdx')); } catch { return []; }
  const out = [];
  for (const f of files) {
    const txt = readFileSync(join(DOCS, dir, f), 'utf8');
    const fm = txt.split('---')[1] || '';
    const title = (/title:\s*"?(.+?)"?\s*$/m.exec(fm) || [])[1] || f;
    const order = parseFloat((/order:\s*([\d.]+)/.exec(fm) || [])[1] || '0');
    out.push({ file: f, order, title });
  }
  return out.sort((a, b) => a.order - b.order);
}

const TRACKS = dirs.map((dir) => {
  const items = (gap[dir] || []).filter((it) => !existsSync(join(DOCS, dir, it.file)));
  return { dir, label: LABELS[dir] || dir, existing: existingLessons(dir), items };
}).filter((t) => t.items.length);

const totalMissing = TRACKS.reduce((s, t) => s + t.items.length, 0);

const script = `export const meta = {
  name: 'backfill-batch',
  description: 'Backfill: session-limit ile eksik kalan ${totalMissing} ders (${TRACKS.length} track)',
  phases: [{ title: 'Author', detail: '${TRACKS.length} track paralel eksik icerik' }],
}
const ROOT = ${JSON.stringify(ROOT)};
const TRACKS = ${JSON.stringify(TRACKS)};
const COMMON = [
  'PEDAGOJI: Sade Turkce, cocuga/yeni baslayana anlatir gibi ama uygun derinlikte. Teknik terim ILK gectiginde parantez ici aciklama. SABIT iskelet: ## Hedef -> ## Sezgi/Benzetme (Callout benzetme) -> ## Kavram -> ## (Canli Ornek/Ornek/Komut) -> ## Adim Adim -> ## Sik Hatalar (Callout uyari) -> (## Alistirma) -> ## Ozet. PROJECT tipi dersler: adim adim proje rehberi (hedef, plan, parcalar, kod, kontrol listesi).',
  'BICIM: SADECE markdown/MDX. ASLA arac-cagri etiketi yazma (content/invoke/parameter/antml kapanis etiketleri). Dosya ## Ozet ile bitsin. Frontmatter title/description iki nokta iceriyorsa degeri CIFT TIRNAK icine al. Markdown metinde ham kucuk-buyuk-isaret etiketi yazma (MDX JSX sanar) — kod blogu veya inline-code icine al.',
  'KRITIK JSX KURALI: prompt/hintOnFail gibi METIN prop degerinde ters-bolu (backslash, ornek n-kacis veya ic ic cift-tirnak) VARSA, degeri CIFT TIRNAK ile DEGIL geri-tirnak template-literal ile ver (prop esittir suslu-parantez geri-tirnak metin geri-tirnak suslu-parantez-kapa). JSX cift-tirnakli attribute backslash kabul etmez ve build kirilir. Ic ice tirnak gerektiren her metin prop icin de template-literal kullan.',
  'BILESENLER: importlar ../../../components/PyCell.astro (Exercise.astro, Callout.astro); her import ayri satir; import ile JSX arasi BOS SATIR. PyCell kod prop backtick template literal. Paket gerekirse packages prop (numpy/pandas/scipy/matplotlib/scikit-learn/statsmodels offline mevcut; sqlite3 builtin). Exercise id <dir>/<dosya-uzantisiz>/ex1 (dosya adiyla eslesin). Callout type benzetme|uyari|ipucu.',
  'CALISMA: saf Python + numpy/pandas/scipy/sklearn/matplotlib (n_jobs=1, plt.show YAZMA, gercek dosya/input YOK -> io.StringIO/:memory:) PyCell olabilir. Web sunucu/GUI/scraping/docker/torch/thread/async-run tarayicida CALISMAZ -> STATIK kod blogu + Callout ipucu Pro Mod (uv komutu). reserved keyword (not/class/...) degisken yapma.',
  'SIDEBAR ORDER: Mevcut dersleri yeniden numaralandirMA. Yeni dersleri pedagojik dogru yere yerlestirmek icin ONDALIK order kullan (ornek mevcut 2 ve 3 arasina 2.5). Sana her track icin mevcut dersler (order, title) verildi; yeni dersi ona gore konumlandir.',
].join('\\n\\n');

phase('Author');
const authored = (await parallel(TRACKS.map((t) => () => {
  const exlist = t.existing.map((e) => '  order ' + e.order + ': ' + e.title).join('\\n');
  const items = t.items.map((it) => '- [' + it.type + '] dosya: ' + t.dir + '/' + it.file + ' | konu: ' + it.topic + ' | neden: ' + it.why).join('\\n');
  const prompt = 'Sen bir Python egitmeni ve teknik yazarsisin. "' + t.label + '" (' + t.dir + ') track ine ASAGIDAKI eksik dersleri + projeleri yaz ve ' + ROOT + '/src/content/docs/' + t.dir + '/ altina .mdx olarak Write et. Her madde icin verilen dosya adini kullan. MEVCUT dosyalara DOKUNMA, sadece listelenen YENI dosyalari yaz.\\n\\nMEVCUT DERSLER (yeniden numaralandirMA, araya ondalik order ile gir):\\n' + exlist + '\\n\\nYAZILACAK YENI ICERIK:\\n' + items + '\\n\\n' + COMMON + '\\n\\nBitince yazdigin dosyalari + verdigin sidebar.order degerlerini listele.';
  return agent(prompt, { label: 'backfill:' + t.dir, phase: 'Author' }).then((r) => ({ dir: t.dir, report: r }));
}))).filter(Boolean);
return { authored };
`;
writeFileSync(outPath, script);
console.log('Yazildi:', outPath, '| track:', TRACKS.length, '| eksik madde:', totalMissing);
for (const t of TRACKS) console.log('  ' + t.dir + ': ' + t.items.length + ' eksik -> ' + t.items.map((i) => i.file).join(', '));
