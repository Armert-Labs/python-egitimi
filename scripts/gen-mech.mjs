// scripts/gen-mech.mjs — mech.json'dan YENI mekatronik/robotik track'leri author eden workflow uretir.
// Yeni track'ler: mevcut ders YOK, order spec'te acik verilir. Kullanim: node scripts/gen-mech.mjs <out.js> [dir...]
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const [, , outPath, ...argDirs] = process.argv;
const ROOT = process.cwd();
const DOCS = join(ROOT, 'src/content/docs');
const spec = JSON.parse(readFileSync(join(ROOT, '.superpowers/sdd/mech.json'), 'utf8'));
const dirs = argDirs.length ? argDirs : Object.keys(spec);

// Idempotent: diskte zaten olan dersleri atla (backfill destegi)
const TRACKS = dirs.map((dir) => {
  const t = spec[dir];
  const items = t.items.filter((it) => !existsSync(join(DOCS, dir, it.file)));
  return { dir, label: t.label, items };
}).filter((t) => t.items.length);

const total = TRACKS.reduce((s, t) => s + t.items.length, 0);

const script = `export const meta = {
  name: 'mech-author',
  description: 'Mekatronik/Robotik: ${TRACKS.length} yeni track, ${total} ders+proje author eder',
  phases: [{ title: 'Author', detail: '${TRACKS.length} track paralel mekatronik icerik' }],
}
const ROOT = ${JSON.stringify(ROOT)};
const TRACKS = ${JSON.stringify(TRACKS)};
const COMMON = [
  'PEDAGOJI: Sade Turkce, yeni baslayana anlatir gibi ama MUHENDISLIK DERINLIGINDE (hedef kitle: mekatronik/robotik muhendisi). Teknik terim ILK gectiginde parantez ici aciklama. SABIT iskelet: ## Hedef -> ## Sezgi/Benzetme (Callout benzetme) -> ## Kavram -> ## (Canli Ornek/Ornek/Komut) -> ## Adim Adim -> ## Sik Hatalar (Callout uyari) -> (## Alistirma) -> ## Ozet. PROJECT tipi dersler: adim adim proje rehberi (hedef, plan, parcalar, kod, kontrol listesi). Konulari AYRINTILI ve DETAYLI anlat; matematigi sezgiyle birlikte ver.',
  'BICIM: SADECE markdown/MDX. ASLA arac-cagri etiketi yazma (content/invoke/parameter/antml kapanis etiketleri). Dosya ## Ozet ile bitsin. Frontmatter title/description iki nokta iceriyorsa degeri CIFT TIRNAK icine al. Markdown metinde ham kucuk-buyuk-isaret etiketi yazma (MDX JSX sanar) — kod blogu veya inline-code icine al.',
  'KRITIK JSX KURALI: prompt/hintOnFail gibi METIN prop degerinde ters-bolu (backslash, ornek n-kacis veya ic ic cift-tirnak) VARSA, degeri CIFT TIRNAK ile DEGIL geri-tirnak template-literal ile ver (prop esittir suslu-parantez geri-tirnak metin geri-tirnak suslu-parantez-kapa). JSX cift-tirnakli attribute backslash kabul etmez ve build kirilir.',
  'BILESENLER: importlar ../../../components/PyCell.astro (Exercise.astro, Callout.astro); her import ayri satir; import ile JSX arasi BOS SATIR. PyCell kod prop backtick template literal. Paket gerekirse packages prop (numpy/scipy/matplotlib/pandas/scikit-learn/statsmodels offline mevcut). Exercise id <dir>/<dosya-uzantisiz>/ex1 (dosya adiyla eslesin). Callout type benzetme|uyari|ipucu.',
  'MEKATRONIK CALISMA KURALI (KRITIK): numpy + scipy (signal/optimize/integrate/linalg/fft) + matplotlib tarayicida CANLI kosar -> sinyal/filtre/FFT/ODE/kontrol-matematigi/transfer-fonksiyonu/Bode/konvolusyon/Sobel/morfoloji/koordinat-donusumu CANLI PyCell yap (plt.show YAZMA, gercek dosya/kamera/port YOK -> np.linspace/uretilmis veri). cv2(OpenCV) / pyserial / rclpy(ROS2) / python-control / pymodbus / gercek kamera-port-donanim tarayicida CALISMAZ -> STATIK kod blogu + Callout ipucu Pro Mod (uv pip install ... ; uv run python ...). Yani: kavramin ALTINDAKI matematigi numpy/scipy ile canli goster, sonra kutuphane API sini Pro Mod statik ver.',
  'ORDER: Bu YENI bir track (mevcut ders yok). Sana her ders icin acik bir order numarasi verildi; frontmatter sidebar.order degerini AYNEN o numara yap. reserved keyword (not/class/...) degisken yapma.',
].join('\\n\\n');

phase('Author');
const authored = (await parallel(TRACKS.map((t) => () => {
  const items = t.items.map((it) => '- order ' + it.order + ' [' + it.type + '] dosya: ' + t.dir + '/' + it.file + ' | konu: ' + it.topic + ' | neden: ' + it.why).join('\\n');
  const prompt = 'Sen bir mekatronik/robotik egitmeni ve teknik yazarsisin. "' + t.label + '" (' + t.dir + ') YENI track i icin asagidaki dersleri + projeleri yaz ve ' + ROOT + '/src/content/docs/' + t.dir + '/ altina .mdx olarak Write et. Her madde icin verilen dosya adini ve order numarasini kullan. Bu track in ilk dersi (order 1) konuyu ve NEDEN mekatronik/robotik icin onemli oldugunu tanitmali.\\n\\nYAZILACAK ICERIK:\\n' + items + '\\n\\n' + COMMON + '\\n\\nBitince yazdigin dosyalari + order degerlerini listele.';
  return agent(prompt, { label: 'mech:' + t.dir, phase: 'Author' }).then((r) => ({ dir: t.dir, report: r }));
}))).filter(Boolean);
return { authored };
`;
writeFileSync(outPath, script);
console.log('Yazildi:', outPath, '| track:', TRACKS.length, '| ders:', total);
for (const t of TRACKS) console.log('  ' + t.dir + ' (' + t.label + '): ' + t.items.length);
