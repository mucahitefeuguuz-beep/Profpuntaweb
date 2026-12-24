/* ==========================================================
   FİRMA BİLGİLERİ - yalnızca burayı doldurun.
   Header, footer, iletişim sayfası ve form buradan beslenir.
   ========================================================== */
const FIRMA = {
  telefon: "",   // örnek: "0212 000 00 00"
  whatsapp: "",  // örnek: "905XXXXXXXXX" veya "0532 000 00 00"
  eposta: "",    // örnek: "info@alanadiniz.com"
  adres: "",     // örnek: "Mahalle, Cadde No, İlçe / İl"
  sosyal: {
    // Tam adresi yazın. Kullanmadığınız hesabın satırını silin, simgesi gizlenir.
    instagram: "",
    linkedin: "",
    youtube: "",
  },
};

/* ---------- Yardımcılar ---------- */
const sec = (secici) => document.querySelectorAll(secici);

// "0532 000 00 00", "532..." veya "+90 532..." yazımlarını 90532... biçimine çevirir
function uluslararasi(numara) {
  let n = numara.replace(/\D/g, "").replace(/^00/, "");
  if (n.startsWith("0")) n = "9" + n;
  else if (n.length === 10) n = "90" + n;
  return n;
}

function whatsappLinki(mesaj) {
  return `https://wa.me/${uluslararasi(FIRMA.whatsapp)}?text=${encodeURIComponent(mesaj)}`;
}

/* ---------- İletişim bilgilerini sayfaya yerleştir ---------- */
// data-iletisim: bağlantıyı kurar. data-yaz: görünen metni de bilgiyle değiştirir.
// Bilgi boşsa HTML'deki yazı ve iletisim.html bağlantısı olduğu gibi kalır.
const baglantilar = {
  telefon: () => `tel:+${uluslararasi(FIRMA.telefon)}`,
  whatsapp: () => whatsappLinki("Merhaba, punta kaynak makineleri hakkında bilgi almak istiyorum."),
  eposta: () => `mailto:${FIRMA.eposta}`,
};

sec("[data-iletisim]").forEach((el) => {
  const tur = el.dataset.iletisim;
  if (!FIRMA[tur]) return;
  if (baglantilar[tur]) el.href = baglantilar[tur]();
  if (tur === "whatsapp") {
    el.target = "_blank";
    el.rel = "noopener";
  }
  if ("yaz" in el.dataset) el.textContent = FIRMA[tur];
});

sec("[data-sosyal]").forEach((el) => {
  const adres = FIRMA.sosyal[el.dataset.sosyal];
  if (adres === undefined) {
    el.remove();
  } else if (adres) {
    el.href = adres;
    el.target = "_blank";
    el.rel = "noopener";
  }
});

sec("[data-yil]").forEach((el) => { el.textContent = new Date().getFullYear(); });

/* ---------- Mobil menü ---------- */
const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");

function menuAyarla(acik) {
  menu.classList.toggle("acik", acik);
  document.body.classList.toggle("menu-acik", acik);
  menuBtn.setAttribute("aria-expanded", String(acik));
  menuBtn.setAttribute("aria-label", acik ? "Menüyü kapat" : "Menüyü aç");
}

menuBtn.addEventListener("click", () => menuAyarla(!menu.classList.contains("acik")));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) menuAyarla(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("acik")) {
    menuAyarla(false);
    menuBtn.focus();
  }
});
window.matchMedia("(min-width: 900px)").addEventListener("change", () => menuAyarla(false));

/* ---------- Kaydırınca belirme ---------- */
if ("IntersectionObserver" in window) {
  const gozcu = new IntersectionObserver((girdiler) => {
    girdiler.forEach((g) => {
      if (!g.isIntersecting) return;
      g.target.classList.add("gorundu");
      gozcu.unobserve(g.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  sec(".belir").forEach((el) => gozcu.observe(el));
} else {
  sec(".belir").forEach((el) => el.classList.add("gorundu"));
}

/* ---------- Güven şeridi: rakamlar görününce sayarak artar ---------- */
// Hedef sayı HTML'den okunur ("25", "1.250"). [X] gibi sayı olmayan metne dokunulmaz.
const SAYMA_SURESI = 1600;
const hareketAz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function say(el, hedef) {
  const baslangic = performance.now();
  const adim = (an) => {
    const oran = Math.min(Math.max((an - baslangic) / SAYMA_SURESI, 0), 1);
    const yumusak = 1 - (1 - oran) ** 3;
    el.textContent = Math.round(hedef * yumusak).toLocaleString("tr-TR");
    if (oran < 1) requestAnimationFrame(adim);
  };
  requestAnimationFrame(adim);
}

if ("IntersectionObserver" in window && !hareketAz) {
  const sayacGozcu = new IntersectionObserver((girdiler) => {
    girdiler.forEach((g) => {
      if (!g.isIntersecting) return;
      sayacGozcu.unobserve(g.target);
      say(g.target, Number(g.target.dataset.sayac));
    });
  }, { threshold: 0.6 });

  sec("[data-sayac]").forEach((el) => {
    const metin = el.textContent.trim();
    if (!/^\d{1,3}(\.\d{3})+$|^\d+$/.test(metin)) return;
    el.dataset.sayac = metin.replace(/\./g, "");
    el.textContent = "0";
    sayacGozcu.observe(el);
  });
}

/* ---------- Giriş sahnesi: durdur/oynat düğmesi ---------- */
// Animasyon CSS ile döner. Düğme yalnızca JavaScript varsa ve hareket azaltma kapalıysa görünür.
// Sahne ekrandan çıkınca animasyon bekler, işlemci boşuna çalışmaz.
const sahne = document.querySelector(".sahne");
const sahneDugme = document.querySelector(".sahne-dugme");
if (sahne && sahneDugme && !hareketAz) {
  sahneDugme.hidden = false;
  sahneDugme.addEventListener("click", () => {
    const durdu = sahneDugme.getAttribute("aria-pressed") !== "true";
    sahneDugme.setAttribute("aria-pressed", String(durdu));
    sahne.classList.toggle("durdu", durdu);
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([g]) => sahne.classList.toggle("disarida", !g.isIntersecting)).observe(sahne);
  }
}

/* ---------- Ürünler: js/urunler.js listesinden kurulur ---------- */
// Ana sayfada öne çıkanlar (#vitrin), ürünler sayfasında liste ve filtre (#urun-listesi),
// ürün detay sayfasında ?id= ile seçilen ürün (#urun-detay)
const vitrinAlani = document.querySelector("#vitrin");
const urunListesi = document.querySelector("#urun-listesi");
const urunDetayi = document.querySelector("#urun-detay");

if (vitrinAlani || urunListesi || urunDetayi) {
  if (typeof URUNLER === "undefined" || typeof URUN_KATEGORILERI === "undefined") {
    sec(".urun-yedek").forEach((el) => el.classList.add("goster"));
  } else {
    if (vitrinAlani) vitriniKur(vitrinAlani);
    if (urunListesi) urunListesiniKur(urunListesi);
    if (urunDetayi) urunDetayiniKur(urunDetayi);
  }
}

// Kategorisi tanımlı olmayan veya id'si tekrar eden ürünü atlar, nedenini konsola yazar
function gecerliUrunler() {
  const kategoriler = new Map(URUN_KATEGORILERI.map((k) => [k.kod, k]));
  const gorulen = new Set();
  return URUNLER.flatMap((urun) => {
    const kat = kategoriler.get(urun.kategori);
    if (!kat) {
      console.warn(`js/urunler.js: "${urun.model}" ürününün kategorisi tanımlı değil: "${urun.kategori}"`);
      return [];
    }
    if (!urun.id || gorulen.has(urun.id)) {
      console.warn(`js/urunler.js: "${urun.model}" ürününün id değeri boş veya başka bir üründe de var: "${urun.id}"`);
      return [];
    }
    gorulen.add(urun.id);
    return [{ urun, kat }];
  });
}

// Ürünün görselleri; hiç yoksa kategorinin çizimi
function urunGorselleri(urun, kat) {
  const liste = (urun.gorseller || []).filter((g) => g && g.yol);
  if (liste.length) return liste.map((g) => ({ yol: g.yol, alt: g.alt || `${urun.model} ${kat.tekil.toLocaleLowerCase("tr")}` }));
  return [{ yol: kat.gorsel, alt: kat.gorselAlt }];
}

function gorselYerlestir(img, gorsel) {
  img.src = gorsel.yol;
  img.alt = gorsel.alt;
  // Fotoğraflar alttan kesik olabilir, alt kenara oturur; çizimler ortalanır
  img.classList.toggle("kart-foto", !gorsel.yol.endsWith(".svg"));
}

function ozellikDegeri(urun, kod) {
  return (urun.ozellikler && urun.ozellikler[kod]) || "[değer]";
}

function detayAdresi(urun) {
  return `urun-detay.html?id=${encodeURIComponent(urun.id)}`;
}
function teklifAdresi(urun) {
  return `iletisim.html?${new URLSearchParams({ urun: urun.model })}#teklif`;
}

function urunKarti({ urun, kat }) {
  const kart = document.querySelector("#urun-sablon").content.firstElementChild.cloneNode(true);
  gorselYerlestir(kart.querySelector("img"), urunGorselleri(urun, kat)[0]);
  kart.querySelector(".urun-kategori").textContent = kat.tekil;
  kart.querySelector(".urun-ad").textContent = urun.model;

  const dl = kart.querySelector(".ozellik");
  URUN_OZELLIKLERI.filter((oz) => oz.kartta).forEach((oz) => {
    const satir = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = oz.ad;
    dd.textContent = ozellikDegeri(urun, oz.kod);
    satir.append(dt, dd);
    dl.append(satir);
  });

  // Kalıptaki data-baglanti: "detay" ürün detay sayfasına, "teklif" iletişim formuna gider
  kart.querySelectorAll("[data-baglanti]").forEach((a) => {
    a.href = a.dataset.baglanti === "detay" ? detayAdresi(urun) : teklifAdresi(urun);
    a.querySelector(".gizli").textContent = `: ${urun.model}`;
  });
  kart.dataset.kategori = kat.kod;
  return kart;
}

function vitriniKur(alan) {
  const hepsi = gecerliUrunler();
  const onecikan = hepsi.filter(({ urun }) => urun.onecikan);
  alan.append(...(onecikan.length ? onecikan : hepsi).slice(0, 3).map(urunKarti));
}

function urunListesiniKur(liste) {
  const kategoriler = new Map(URUN_KATEGORILERI.map((k) => [k.kod, k]));
  const filtre = document.querySelector(".filtre");
  const sayi = document.querySelector(".urun-sayi");
  const bos = document.querySelector(".urun-bos");

  // Kartlar bir kez kurulur, filtre yalnızca gizler veya gösterir
  const kartlar = gecerliUrunler().map(urunKarti);
  liste.append(...kartlar);

  // Filtre butonları yalnızca birden fazla kategori varken gösterilir
  const filtreVar = URUN_KATEGORILERI.length > 1;
  const butonlar = !filtreVar ? [] : [{ kod: "", ad: "Tümü" }, ...URUN_KATEGORILERI].map((k) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = k.ad;
    b.dataset.kod = k.kod;
    b.addEventListener("click", () => filtrele(k.kod, true));
    return b;
  });
  filtre.append(...butonlar);
  filtre.hidden = !filtreVar;

  function filtrele(kod, adresiGuncelle) {
    let gorunen = 0;
    kartlar.forEach((kart) => {
      const goster = !kod || kart.dataset.kategori === kod;
      kart.hidden = !goster;
      if (goster) gorunen++;
    });
    butonlar.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.kod === kod)));

    const ad = kod ? kategoriler.get(kod).ad : "Tüm kategoriler";
    sayi.textContent = filtreVar ? `${ad}: ${gorunen} ürün` : `${gorunen} ürün`;
    bos.hidden = gorunen > 0;

    // Seçilen kategori adreste kalır: sayfa yenilenince veya bağlantı paylaşılınca aynı filtre açılır
    if (adresiGuncelle) {
      const url = new URL(location.href);
      if (kod) url.searchParams.set("kategori", kod);
      else url.searchParams.delete("kategori");
      history.replaceState(null, "", url);
    }
  }

  const ilk = new URLSearchParams(location.search).get("kategori");
  filtrele(filtreVar && kategoriler.has(ilk) ? ilk : "", false);
}

/* ---------- Ürün detay sayfası: urun-detay.html?id=model-1 ---------- */
function urunDetayiniKur(alan) {
  const id = new URLSearchParams(location.search).get("id");
  const hepsi = gecerliUrunler();
  const secilen = hepsi.find(({ urun }) => urun.id === id);
  const bulunamadi = document.querySelector(".urun-bulunamadi");

  if (!secilen) {
    bulunamadi.hidden = false;
    document.title = "Ürün bulunamadı | Profcu Punta";
    return;
  }
  const { urun, kat } = secilen;

  // Başlık, açıklama ve konum çubuğu
  document.title = `${urun.model} | ${kat.tekil} | Profcu Punta`;
  const aciklamaMeta = document.querySelector('meta[name="description"]');
  if (aciklamaMeta && urun.aciklama) aciklamaMeta.content = `${urun.model}: ${urun.aciklama}`;
  alan.querySelectorAll("[data-urun-ad]").forEach((el) => { el.textContent = urun.model; });
  alan.querySelector(".urun-kategori").textContent = kat.tekil;
  alan.querySelector(".detay-aciklama").textContent = urun.aciklama || "[Ürün açıklaması]";

  // Galeri: büyük görsel ve önizlemeler. Tek görsel varsa önizleme satırı gizli kalır.
  const gorseller = urunGorselleri(urun, kat);
  const buyuk = alan.querySelector(".galeri-buyuk img");
  const kucukler = alan.querySelector(".galeri-kucuk");
  gorselYerlestir(buyuk, gorseller[0]);
  if (gorseller.length > 1) {
    const butonlar = gorseller.map((g, i) => {
      const li = document.createElement("li");
      const b = document.createElement("button");
      const img = document.createElement("img");
      b.type = "button";
      b.setAttribute("aria-label", `Görsel ${i + 1} / ${gorseller.length}: ${g.alt}`);
      b.setAttribute("aria-pressed", String(i === 0));
      img.src = g.yol;
      img.alt = "";
      img.width = 120;
      img.height = 120;
      img.loading = "lazy";
      b.append(img);
      b.addEventListener("click", () => {
        gorselYerlestir(buyuk, g);
        butonlar.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      });
      li.append(b);
      kucukler.append(li);
      return b;
    });
    kucukler.hidden = false;
  }

  // Öne çıkan değerler ve tam teknik tablo
  const ozet = alan.querySelector(".detay-ozet");
  URUN_OZELLIKLERI.filter((oz) => oz.kartta).forEach((oz) => {
    const satir = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = oz.ad;
    dd.textContent = ozellikDegeri(urun, oz.kod);
    satir.append(dt, dd);
    ozet.append(satir);
  });
  const govde = alan.querySelector(".teknik-tablo tbody");
  URUN_OZELLIKLERI.forEach((oz) => {
    const tr = document.createElement("tr");
    const th = document.createElement("th");
    const td = document.createElement("td");
    th.scope = "row";
    th.textContent = oz.ad;
    td.textContent = ozellikDegeri(urun, oz.kod);
    tr.append(th, td);
    govde.append(tr);
  });

  // Avantajlar
  const avantajlar = (urun.avantajlar || []).filter((a) => a && a.trim());
  alan.querySelector(".avantajlar").append(...(avantajlar.length ? avantajlar : ["[Avantaj]"]).map((a) => {
    const li = document.createElement("li");
    li.textContent = a;
    return li;
  }));

  // PDF katalog: dosya yoksa buton yerine görünür bir taslak notu
  const katalog = alan.querySelector(".katalog-btn");
  if (urun.katalog) {
    katalog.href = urun.katalog;
    katalog.setAttribute("download", "");
    katalog.hidden = false;
  } else {
    alan.querySelector(".katalog-yok").hidden = false;
  }

  // WhatsApp: ürün adıyla hazır mesaj
  const wa = alan.querySelector(".detay-whatsapp");
  if (FIRMA.whatsapp) {
    wa.href = whatsappLinki(`Merhaba, ${urun.model} hakkında bilgi almak istiyorum.`);
    wa.target = "_blank";
    wa.rel = "noopener";
  }

  // Teklif formu bu ürünle dolu gelir
  const urunAlani = document.querySelector("#teklif-formu [name=urun]");
  if (urunAlani) urunAlani.value = urun.model;

  // Benzer ürünler: önce aynı kategori, yetmezse diğerleri; en fazla 3
  const digerleri = hepsi.filter((x) => x.urun.id !== urun.id);
  const benzer = [...digerleri.filter((x) => x.kat.kod === kat.kod), ...digerleri.filter((x) => x.kat.kod !== kat.kod)].slice(0, 3);
  if (benzer.length) {
    document.querySelector("#benzer-urunler").append(...benzer.map(urunKarti));
    document.querySelector(".benzer-bolum").hidden = false;
  }

  alan.hidden = false;
}

/* ---------- Teklif formu: bilgileri WhatsApp mesajına çevirir ---------- */
const form = document.querySelector("#teklif-formu");

if (form) {
  // urunler.html'den gelen ?urun=... model adını forma taşı
  const secilenUrun = new URLSearchParams(location.search).get("urun");
  if (secilenUrun) form.urun.value = secilenUrun;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const durum = form.querySelector(".form-durum");

    if (!FIRMA.whatsapp) {
      durum.textContent = "WhatsApp numarası henüz tanımlanmadı. js/main.js dosyasındaki FIRMA bölümüne ekleyin.";
      return;
    }

    const satirlar = [
      ["Ad soyad", form.ad.value],
      ["Firma", form.firma.value],
      ["Model", form.urun.value],
      ["Sac cinsi ve kalınlığı", form.sac.value],
      ["Açıklama", form.aciklama.value],
    ]
      .filter(([, deger]) => deger.trim())
      .map(([ad, deger]) => `${ad}: ${deger.trim()}`);

    window.open(whatsappLinki(["Merhaba, teklif almak istiyorum.", "", ...satirlar].join("\n")), "_blank", "noopener");
    durum.textContent = "WhatsApp açılıyor. Talebinizin bize ulaşması için mesajı oradan gönderin.";
  });
}
