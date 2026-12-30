/* ==========================================================
   FİRMA BİLGİLERİ - yalnızca burayı doldurun.
   Header, footer, iletişim sayfası ve form buradan beslenir.
   ========================================================== */
const FIRMA = {
  telefon: "0535 520 51 63",
  whatsapp: "0535 520 51 63", // Sağ alttaki düğme ve telefondaki alt çubuk. Boş bırakılırsa HTML'deki numara kalır.
  eposta: "info@profcupunta.com", // Randevu ve teklif talepleri bu adrese e-posta olarak gelir.
  adres: "İkitelli OSB Saraçlar Sanayi Sitesi 3. Blok No: 8, Başakşehir / İstanbul",
  sosyal: {
    // Tam adresi yazın. Kullanmadığınız hesabın satırını silin, simgesi gizlenir.
    instagram: "https://www.instagram.com/profcupunta/",
    linkedin: "https://www.linkedin.com/in/cahit-u%C4%9Fuz-0054b9459/",
    youtube: "",
  },
};

/* ---------- Yardımcılar ---------- */
const sec = (secici) => document.querySelectorAll(secici);

// WhatsApp düğmesine basınca mesaj kutusunda hazır gelen metin. Ürün detayında sonuna model adı eklenir.
const WHATSAPP_MESAJI = "Merhaba, punta kaynak makineleri hakkında bilgi almak istiyorum.";

// "0532 000 00 00", "532..." veya "+90 532..." yazımlarını 90532... biçimine çevirir
function uluslararasi(numara) {
  let n = numara.replace(/\D/g, "").replace(/^00/, "");
  if (n.startsWith("0")) n = "9" + n;
  else if (n.length === 10) n = "90" + n;
  return n;
}

/* ---------- İletişim bilgilerini sayfaya yerleştir ---------- */
// data-iletisim: bağlantıyı kurar. data-yaz: görünen metni de bilgiyle değiştirir.
// data-konu: e-posta bağlantısının konusu (yoksa "Punta kaynak makineleri hakkında"; örnek: KVKK sayfası).
// Bilgi boşsa HTML'deki yazı ve iletisim.html bağlantısı olduğu gibi kalır.
const baglantilar = {
  telefon: () => `tel:+${uluslararasi(FIRMA.telefon)}`,
  eposta: (el) => `mailto:${FIRMA.eposta}?subject=${encodeURIComponent(el.dataset.konu || "Punta kaynak makineleri hakkında")}`,
  whatsapp: () => whatsappAdresi(WHATSAPP_MESAJI),
};

function whatsappAdresi(mesaj) {
  return `https://wa.me/${uluslararasi(FIRMA.whatsapp)}?text=${encodeURIComponent(mesaj)}`;
}

function iletisimYerlestir() {
  sec("[data-iletisim]").forEach((el) => {
    const tur = el.dataset.iletisim;
    if (!FIRMA[tur]) return;
    if (baglantilar[tur]) el.href = baglantilar[tur](el);
    if ("yaz" in el.dataset) el.textContent = FIRMA[tur];
  });
}
iletisimYerlestir();

sec("[data-sosyal]").forEach((el) => {
  const adres = FIRMA.sosyal[el.dataset.sosyal];
  if (adres === undefined) {
    el.remove();
  } else if (adres) {
    // Adres girilene kadar simge "hesap eklenecek" diye okunur (role="img"); adres gelince gerçek bağlantı olur
    el.href = adres;
    el.target = "_blank";
    el.rel = "noopener";
    el.removeAttribute("role");
    el.setAttribute("aria-label", el.getAttribute("aria-label").replace(/: hesap eklenecek$/, ""));
  }
});

sec("[data-yil]").forEach((el) => { el.textContent = new Date().getFullYear(); });

/* ---------- Mobil menü ---------- */
// Öğeler her seferinde yeniden aranır: ana sayfada header React bölümünün içindedir ve baştan çizilebilir
const menuAcik = () => document.querySelector(".menu").classList.contains("acik");

function menuAyarla(acik) {
  const menuBtn = document.querySelector(".menu-btn");
  document.querySelector(".menu").classList.toggle("acik", acik);
  document.body.classList.toggle("menu-acik", acik);
  menuBtn.setAttribute("aria-expanded", String(acik));
  menuBtn.setAttribute("aria-label", acik ? "Menüyü kapat" : "Menüyü aç");
}

document.addEventListener("click", (e) => {
  if (e.target.closest(".menu-btn")) menuAyarla(!menuAcik());
  else if (e.target.closest(".menu a")) menuAyarla(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menuAcik()) {
    menuAyarla(false);
    document.querySelector(".menu-btn").focus();
  }
});
window.matchMedia("(min-width: 900px)").addEventListener("change", () => menuAyarla(false));

/* ---------- Header: kaydırınca incelir (yalnızca geniş ekranda görünür bir fark yaratır) ---------- */
let headerBekliyor = false;
const headerAyarla = () => {
  document.querySelector(".header")?.classList.toggle("kucuk", window.scrollY > 24);
  headerBekliyor = false;
};
window.addEventListener("scroll", () => {
  if (!headerBekliyor) { headerBekliyor = true; requestAnimationFrame(headerAyarla); }
}, { passive: true });
headerAyarla();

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
}

// Teknik değerleri <dl> içine "etiket / değer" çiftleri olarak yazar (kartta ve detayda 2×2 ızgara)
function degerleriYaz(dl, urun, ozellikler) {
  ozellikler.filter((oz) => ozellikVar(urun, oz.kod)).forEach((oz) => {
    const satir = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = oz.ad;
    dd.textContent = ozellikDegeri(urun, oz.kod);
    satir.append(dt, dd);
    dl.append(satir);
  });
}

// Değer null ise o özellik bu üründe yoktur: satır hiç yazılmaz (boşsa "[değer]" taslağı görünür)
function ozellikVar(urun, kod) {
  return !(urun.ozellikler && urun.ozellikler[kod] === null);
}
function ozellikDegeri(urun, kod) {
  return (urun.ozellikler && urun.ozellikler[kod]) || "[değer]";
}

function detayAdresi(urun) {
  return `urun-detay.html?id=${encodeURIComponent(urun.id)}`;
}
function teklifAdresi(urun) {
  return `iletisim.html?${new URLSearchParams({ urun: urun.model })}#randevu`;
}

function urunKarti({ urun, kat }) {
  const kart = document.querySelector("#urun-sablon").content.firstElementChild.cloneNode(true);
  const gorseller = urunGorselleri(urun, kat);
  const ilkGorsel = kart.querySelector(".kart-gorsel img");
  gorselYerlestir(ilkGorsel, gorseller[0]);
  // İkinci fotoğraf varsa üstüne gelince öbür açı görünür (aynı ürünün tekrarı: ekran okuyucuya gösterilmez)
  if (gorseller[1]) {
    const ikinci = ilkGorsel.cloneNode();
    gorselYerlestir(ikinci, gorseller[1]);
    ikinci.alt = "";
    ikinci.classList.add("kart-ikinci");
    ilkGorsel.after(ikinci);
  }
  kart.querySelector(".urun-kategori").textContent = kat.tekil;
  kart.querySelector(".urun-ad").textContent = urun.model;
  degerleriYaz(kart.querySelector(".degerler"), urun, URUN_OZELLIKLERI.filter((oz) => oz.kartta));

  // Kalıptaki data-baglanti: "detay" ürün detay sayfasına, "teklif" randevu talebine gider.
  // Görsel de detaya gider; klavyede ve ekran okuyucuda yalnızca "Detaylı Bilgi" butonu sayılır.
  kart.querySelectorAll("[data-baglanti]").forEach((a) => {
    a.href = a.dataset.baglanti === "detay" ? detayAdresi(urun) : teklifAdresi(urun);
    const gizli = a.querySelector(".gizli");
    if (gizli) gizli.textContent = `: ${urun.model}`;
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
  liste.dataset.kuruldu = ""; // yükleme sırasında ayrılan yer (css, "Yükleme sırasında yer ayırma") kalkar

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

  // Galeri: büyük görsel ve önizlemeler. Tek görsel varsa önizleme satırı ve sayaç gizli kalır.
  // Telefonda büyük görselin üstünde parmakla sola/sağa kaydırınca sıradaki görsel gelir.
  const gorseller = urunGorselleri(urun, kat);
  const buyukAlan = alan.querySelector(".galeri-buyuk");
  const buyuk = buyukAlan.querySelector("img");
  const sayac = buyukAlan.querySelector(".galeri-sayac");
  const kucukler = alan.querySelector(".galeri-kucuk");
  let butonlar = [];
  let sira = 0;
  function gorselGoster(i) {
    sira = (i + gorseller.length) % gorseller.length;
    gorselYerlestir(buyuk, gorseller[sira]);
    butonlar.forEach((b, j) => b.setAttribute("aria-pressed", String(j === sira)));
    sayac.textContent = `${sira + 1} / ${gorseller.length}`;
  }
  gorselYerlestir(buyuk, gorseller[0]);
  if (gorseller.length > 1) {
    butonlar = gorseller.map((g, i) => {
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
      b.addEventListener("click", () => gorselGoster(i));
      li.append(b);
      kucukler.append(li);
      return b;
    });
    kucukler.hidden = false;
    sayac.hidden = false;
    sayac.textContent = `1 / ${gorseller.length}`;

    let basX = null;
    let basY = 0;
    buyuk.draggable = false; // fareyle sürüklerken tarayıcı görseli taşımaya başlamasın
    buyukAlan.addEventListener("pointerdown", (e) => { basX = e.clientX; basY = e.clientY; });
    buyukAlan.addEventListener("pointercancel", () => { basX = null; });
    buyukAlan.addEventListener("pointerup", (e) => {
      if (basX === null) return;
      const dx = e.clientX - basX;
      const dy = e.clientY - basY;
      basX = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) gorselGoster(sira + (dx < 0 ? 1 : -1));
    });
  }

  // Öne çıkan değerler ve tam teknik tablo
  degerleriYaz(alan.querySelector(".detay-degerler"), urun, URUN_OZELLIKLERI.filter((oz) => oz.kartta));
  const govde = alan.querySelector(".teknik-tablo tbody");
  URUN_OZELLIKLERI.filter((oz) => ozellikVar(urun, oz.kod)).forEach((oz) => {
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

  // "Sorunuz mu var?" bağlantısı konusu model adıyla dolu bir e-posta açar; adres yoksa iletişim sayfasına gider
  const eposta = alan.querySelector(".detay-eposta");
  if (FIRMA.eposta) {
    eposta.href = `mailto:${FIRMA.eposta}?subject=${encodeURIComponent(`${urun.model} hakkında`)}`;
  }

  // "Bu ürün için teklif al" randevu talebine model adıyla gider (kartlardaki "Teklif İste" ile aynı adres)
  alan.querySelector(".detay-teklif").href = teklifAdresi(urun);

  // WhatsApp düğmesi ve alt çubuk: hazır mesajın sonuna model adı eklenir
  if (FIRMA.whatsapp) {
    const mesaj = `${WHATSAPP_MESAJI} İlgilendiğim model: ${urun.model}`;
    sec('[data-iletisim="whatsapp"]').forEach((a) => { a.href = whatsappAdresi(mesaj); });
  }

  // Benzer ürünler: önce aynı kategori, yetmezse diğerleri; en fazla 3
  const digerleri = hepsi.filter((x) => x.urun.id !== urun.id);
  const benzer = [...digerleri.filter((x) => x.kat.kod === kat.kod), ...digerleri.filter((x) => x.kat.kod !== kat.kod)].slice(0, 3);
  if (benzer.length) {
    document.querySelector("#benzer-urunler").append(...benzer.map(urunKarti));
    document.querySelector(".benzer-bolum").hidden = false;
  }

  alan.hidden = false;
}

/* ---------- Kaydırınca belirme ---------- */
// Ürün kartları yukarıda kurulduktan sonra çalışır, böylece onlar da sırayla belirir.
// Görünür olan öğeye "gorundu" eklenir; hareketin kendisi css/style.css, "9. Animasyon" içindedir.
// --i: öğenin sırası. Kartlar ve maddeler, güven şeridindeki noktalar ve süreç adımları bu sırayla belirir.
const IZLENEN = ".belir, .belir-grup, .guven-liste, .surec";

sec(".belir-grup, .guven-liste, .surec").forEach((grup) => {
  [...grup.children].forEach((el, i) => el.style.setProperty("--i", i));
});

if ("IntersectionObserver" in window) {
  const gozcu = new IntersectionObserver((girdiler) => {
    girdiler.forEach((g) => {
      if (!g.isIntersecting) return;
      g.target.classList.add("gorundu");
      gozcu.unobserve(g.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  sec(IZLENEN).forEach((el) => gozcu.observe(el));
} else {
  sec(IZLENEN).forEach((el) => el.classList.add("gorundu"));
}
