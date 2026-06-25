import type { PyError, HumanError } from './types';

interface Rule { title: string; explain: (m: string) => string; hint: string; }

const RULES: Record<string, Rule> = {
  NameError: {
    title: 'Tanımsız isim (henüz var olmayan bir değişken/fonksiyon)',
    explain: (m) => {
      const name = /name '(.+?)'/.exec(m)?.[1];
      return name ? `'${name}' adında bir şey kullandın ama önce tanımlamadın.` : 'Tanımlamadığın bir isim kullandın.';
    },
    hint: 'Bu ismi kullanmadan önce ona bir değer atadığından (ör. `x = 5`) veya doğru yazdığından emin ol.',
  },
  SyntaxError: {
    title: 'Sözdizimi hatası (Python cümleni anlayamadı)',
    explain: () => 'Kodun yazım kuralına uymuyor — eksik `:`, kapanmayan parantez veya yanlış girinti olabilir.',
    hint: 'Satırın sonundaki `:` işaretini, parantezlerin kapandığını ve girintileri kontrol et.',
  },
  IndentationError: {
    title: 'Girinti hatası (boşluklar tutmuyor)',
    explain: () => 'Python blokları girinti (boşluk) ile belirler; girintilerin tutarlı değil.',
    hint: 'Aynı blok içindeki satırların aynı sayıda boşlukla (genelde 4) başladığından emin ol.',
  },
  TypeError: {
    title: 'Tip hatası (uyumsuz türler)',
    explain: (m) => `Birbirine uymayan türleri bir arada kullandın. (${m})`,
    hint: 'Örneğin metin ile sayıyı toplayamazsın; `int()` / `str()` ile dönüştürmen gerekebilir.',
  },
  ZeroDivisionError: {
    title: 'Sıfıra bölme',
    explain: () => 'Bir sayıyı sıfıra böldün — bu matematikte tanımsız.',
    hint: 'Bölenin sıfır olmadığından emin ol (ör. `if b != 0:`).',
  },
  IndexError: {
    title: 'Liste sınırı aşıldı',
    explain: () => 'Listede olmayan bir sıradaki elemana ulaşmaya çalıştın.',
    hint: 'Liste 0\'dan başlar; son eleman `len(liste)-1` sırasındadır.',
  },
  KeyError: {
    title: 'Sözlükte olmayan anahtar',
    explain: (m) => `Sözlükte ${m} anahtarı yok.`,
    hint: 'Anahtarın var olduğundan emin ol veya `.get(anahtar)` kullan.',
  },
};

export function humanizeError(err: PyError): HumanError {
  const rule = RULES[err.type];
  if (rule) {
    return { title: rule.title, explanation: rule.explain(err.message), hint: rule.hint, lineno: err.lineno };
  }
  return {
    title: `Hata: ${err.type}`,
    explanation: `Kodun çalışırken bir sorun oluştu: ${err.message}`,
    hint: 'Hata mesajını oku; genelde sorunun ne olduğunu söyler. Satırı kontrol et.',
    lineno: err.lineno,
  };
}
