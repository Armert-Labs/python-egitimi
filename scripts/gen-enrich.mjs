// scripts/gen-enrich.mjs — verilen track'lerin derslerini YERİNDE zenginleştiren workflow üretir.
// Her agent bir track alır; "Mekatronik bağlantısı" işareti OLMAYAN dersleri zenginleştirir (idempotent).
// Kullanım: node scripts/gen-enrich.mjs <out.js> <dir...>
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const [, , outPath, ...dirs] = process.argv;
const ROOT = process.cwd();
const DOCS = join(ROOT, 'src/content/docs');
const LABELS = JSON.parse(readFileSync(join(ROOT, '.superpowers/sdd/track-labels.json'), 'utf8'));
const MARK = 'Mekatronik bağlantısı';

function pending(dir) {
  let files;
  try { files = readdirSync(join(DOCS, dir)).filter((f) => f.endsWith('.mdx')); } catch { return []; }
  return files.filter((f) => !readFileSync(join(DOCS, dir, f), 'utf8').includes(MARK)).sort();
}

const TRACKS = dirs.map((dir) => ({ dir, label: LABELS[dir] || dir, files: pending(dir) })).filter((t) => t.files.length);
const total = TRACKS.reduce((s, t) => s + t.files.length, 0);

const script = `export const meta = {
  name: 'enrich-batch',
  description: 'Yerinde zenginleştirme (mekatronik merceği + derinlik): ${TRACKS.length} track, ${total} ders',
  phases: [{ title: 'Enrich', detail: '${TRACKS.length} track paralel yerinde zenginleştirme' }],
}
const ROOT = ${JSON.stringify(ROOT)};
const TRACKS = ${JSON.stringify(TRACKS)};
const RULES = [
  'GÖREV: Sana verilen track in HER dersini (.mdx) tek tek OKU, sonra YERİNDE zenginleştirilmiş halini Write ile aynen o dosyaya yaz. Hedef kitle: SIFIRDAN ZİRVEYE çıkmak isteyen MEKATRONİK MÜHENDİSİ.',
  'MUTLAK KORUMA (kritik): frontmatter (title/description/sidebar.order), TÜM import satırları, ve TÜM PyCell/Exercise bileşenleri ile prop değerleri (code, starterCode, tests, solution, hintOnFail) KARAKTER KARAKTER AYNEN korunur. Çalışan kodun içine ASLA dokunma, tek boşluğunu bile değiştirme, hücre silme/ekleme yapma. Mevcut metni SİLME — sadece DERİNLEŞTİR ve EKLE.',
  'ZENGİNLEŞTİRME 1 — DERİNLİK: ## Kavram ve ## Adım Adım bölümlerini daha DETAYLI yap: sezgiyi güçlendir, NEDEN/nasıl çalıştığını aç, kenar durumları (edge case) ve sık karışan noktaları ekle. Açıklamalar uzun paragraf değil, net ve katmanlı olsun. Var olan doğru anlatımı koru, üstüne ekle.',
  'ZENGİNLEŞTİRME 2 — MEKATRONİK MERCEĞİ (zorunlu): ## Özet ten HEMEN ÖNCE bir <Callout type="ipucu"> ekle; ilk satırı **Mekatronik bağlantısı:** (kalın) olsun ve BU DERSİN konusunu somut, teknik olarak DOĞRU bir mekatronik/robotik/gömülü senaryoya bağlasın (örnekler: sensör okuma/kalibrasyon, motor-servo kontrolü, PID/kontrol döngüsü, mikrodenetleyici/gömülü bellek-zaman kısıtı, UART/seri protokol, ROS düğümü, sinyal/filtreleme, gerçek-zaman timing, enkoder/IMU verisi). GENEL geçer laf DEĞİL — derse özgü, kısa ve öğretici. "Mekatronik bağlantısı" ifadesi metinde AYNEN geçmeli.',
  'ZENGİNLEŞTİRME 3 — İNCE DERS: Ders kısa/yüzeyselse, bir çalışan ek örnek (saf Python veya numpy/scipy/pandas/matplotlib — tarayıcıda koşar) VEYA kısa bir ek alıştırma ekle. Donanım/sunucu/GUI gereken örnek STATİK kod + Pro Mod (uv) Callout u olur.',
  'BİÇİM: SADECE markdown/MDX. Arac-cagri etiketi YAZMA. Dosya ## Özet ile bitsin. Frontmatter degeri iki nokta iceriyorsa CIFT TIRNAK. Markdown metinde ham < > yazma (kod/inline-code icine al). Yeni PyCell/Exercise eklersen: code prop backtick template-literal; backslash/ic-tirnak iceren METIN prop (prompt/hintOnFail/tests/solution/starterCode) CIFT TIRNAK DEGIL backtick template-literal ile; Exercise id <dir>/<dosya>/exN dosya adiyla eslesin; import lar ../../../components/...; reserved keyword (not/class) degisken yapma.',
  'İSKELET: Mevcut bölüm sırasını koru (## Hedef -> ## Sezgi -> ## Kavram -> ... -> ## Sık Hatalar -> (## Alıştırma) -> [Mekatronik Callout] -> ## Özet). Yeni Mekatronik Callout u Özet ten hemen önce yerleştir.',
].join('\\n\\n');

phase('Enrich');
const done = (await parallel(TRACKS.map((t) => () => {
  const list = t.files.map((f) => '- ' + ROOT + '/src/content/docs/' + t.dir + '/' + f).join('\\n');
  const prompt = 'Sen bir Python egitmeni, mekatronik muhendisi ve teknik yazarsisin. "' + t.label + '" (' + t.dir + ') track indeki ASAGIDAKI derslerin HER BIRINI yerinde zenginlestir (oku -> zenginlestir -> ayni dosyaya Write):\\n' + list + '\\n\\n' + RULES + '\\n\\nHer dosyayi tek tek isle. Bitince zenginlestirdigin dosyalari listele.';
  return agent(prompt, { label: 'enrich:' + t.dir, phase: 'Enrich' }).then((r) => ({ dir: t.dir, n: t.files.length, report: r }));
}))).filter(Boolean);
return { done };
`;
writeFileSync(outPath, script);
console.log('Yazildi:', outPath, '| track:', TRACKS.length, '| bekleyen ders:', total);
for (const t of TRACKS) console.log('  ' + t.dir + ': ' + t.files.length);
