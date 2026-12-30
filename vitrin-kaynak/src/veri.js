// js/urunler.js ve js/hero-medya.js verisini vitrinin kullandığı sade biçime çevirir.
// Hem derlemede (derle.mjs) hem tarayıcıda aynı kod çalışır; bu yüzden hazır HTML ile React çıktısı aynıdır.

// "[değer]" veya "100 [birim]" gibi taslaklar ve null değerler vitrinde gösterilmez
const dolu = (deger) => Boolean(deger) && !/\[.*\]/.test(deger);

// "PROFCU Dik Tip Punta Kaynak Makinesi" → büyük yazılan ayırt edici kısım: "Dik Tip Punta"
// Baştaki ve sondaki ortak sözcükler ekran okuyucu ve arama motoru için bağlantıda kalır.
function adiBol(model) {
  const [, on = "", orta, son = ""] = model.match(/^(PROFCU\s+)?(.*?)(\s+Kaynak Makinesi)?$/);
  return { on, orta: orta || model, son };
}

export function modelleriHazirla(urunler, kategoriler, ozellikler) {
  const kategori = new Map(kategoriler.map((k) => [k.kod, k]));
  const ozellikAdi = new Map(ozellikler.map((o) => [o.kod, o.ad]));
  const gorulen = new Set();

  return urunler.flatMap((urun) => {
    const kat = kategori.get(urun.kategori);
    if (!kat || !urun.id || gorulen.has(urun.id)) return []; // js/main.js ile aynı kural
    gorulen.add(urun.id);

    const deger = (kod) => (dolu(urun.ozellikler?.[kod]) ? urun.ozellikler[kod] : "");
    const gorsel = (urun.gorseller || []).find((g) => g?.yol);
    return [{
      id: urun.id,
      model: urun.model,
      ad: adiBol(urun.model),
      adres: `urun-detay.html?id=${encodeURIComponent(urun.id)}`,
      gorsel: gorsel ? gorsel.yol : kat.gorsel,
      guc: deger("guc"),
      calisma: deger("calisma"),
      // Önizlemede satırda yazmayan ilk iki dolu değer
      ek: ["kol", "agirlik", "sogutma", "kontrol"]
        .filter((kod) => deger(kod))
        .slice(0, 2)
        .map((kod) => ({ ad: ozellikAdi.get(kod) || kod, deger: deger(kod) })),
    }];
  });
}

// Uygulama alanı kartlarındaki "45 kVA, 250 mm kol" satırı: { "model-2": "…" }. Bilinmeyen değer yazılmaz.
export function alanDegerleri(urunler) {
  return Object.fromEntries(urunler.map(({ id, ozellikler: oz = {} }) => [
    id,
    [/kVA/.test(oz.guc) && oz.guc, /\d.*mm/.test(oz.kol) && `${oz.kol} kol`].filter(Boolean).join(", "),
  ]));
}

// Hazır HTML'in hangi veriyle üretildiğini gösteren kısa imza (index.html, data-imza)
export function imza(veri) {
  const metin = JSON.stringify(veri);
  let h = 5381;
  for (let i = 0; i < metin.length; i++) h = ((h * 33) ^ metin.charCodeAt(i)) >>> 0;
  return h.toString(36);
}
