/* ==========================================================
   FİRMA BİLGİLERİ - yalnızca burayı doldurun.
   Header, footer, iletişim sayfası ve form buradan beslenir.
   ========================================================== */
const FIRMA = {
  telefon: "0535 520 51 63",
  eposta: "info@profcupunta.com", // Teklif formu ve randevu talepleri bu adrese e-posta olarak gelir.
  adres: "İkitelli OSB Saraçlar Sanayi Sitesi 3. Blok No: 8, Başakşehir / İstanbul",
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

/* ---------- İletişim bilgilerini sayfaya yerleştir ---------- */
// data-iletisim: bağlantıyı kurar. data-yaz: görünen metni de bilgiyle değiştirir.
// Bilgi boşsa HTML'deki yazı ve iletisim.html bağlantısı olduğu gibi kalır.
const baglantilar = {
  telefon: () => `tel:+${uluslararasi(FIRMA.telefon)}`,
  eposta: () => `mailto:${FIRMA.eposta}?subject=${encodeURIComponent("Punta kaynak makineleri hakkında")}`,
};

sec("[data-iletisim]").forEach((el) => {
  const tur = el.dataset.iletisim;
  if (!FIRMA[tur]) return;
  if (baglantilar[tur]) el.href = baglantilar[tur]();
  if ("yaz" in el.dataset) el.textContent = FIRMA[tur];
});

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

/* ---------- Header: kaydırınca incelir (yalnızca geniş ekranda görünür bir fark yaratır) ---------- */
const header = document.querySelector(".header");
if (header) {
  let bekliyor = false;
  const headerAyarla = () => {
    header.classList.toggle("kucuk", window.scrollY > 24);
    bekliyor = false;
  };
  window.addEventListener("scroll", () => {
    if (!bekliyor) { bekliyor = true; requestAnimationFrame(headerAyarla); }
  }, { passive: true });
  headerAyarla();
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
  ozellikler.forEach((oz) => {
    const satir = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = oz.ad;
    dd.textContent = ozellikDegeri(urun, oz.kod);
    satir.append(dt, dd);
    dl.append(satir);
  });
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

  // "Sorunuz mu var?" bağlantısı konusu model adıyla dolu bir e-posta açar; adres yoksa iletişim sayfasına gider
  const eposta = alan.querySelector(".detay-eposta");
  if (FIRMA.eposta) {
    eposta.href = `mailto:${FIRMA.eposta}?subject=${encodeURIComponent(`${urun.model} hakkında`)}`;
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

/* ---------- Kaydırınca belirme ---------- */
// Ürün kartları yukarıda kurulduktan sonra çalışır, böylece onlar da sırayla belirir.
// Görünür olan öğeye "gorundu" eklenir; hareketin kendisi css/style.css, "9. Animasyon" içindedir.
// --i: öğenin sırası. Kartlar ve maddeler, güven şeridindeki noktalar ve süreç adımları bu sırayla belirir.
const IZLENEN = ".belir, .belir-grup, .guven-liste, .alanlar, .surec";

sec(".belir-grup, .guven-liste, .surec").forEach((grup) => {
  [...grup.children].forEach((el, i) => el.style.setProperty("--i", i));
});
// Uygulama alanları: bütün çizimlerdeki punta noktaları tek bir sıra halinde atılır
sec(".alanlar .punta circle").forEach((nokta, i) => nokta.style.setProperty("--i", i));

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

/* ---------- Teklif formu: talebi e-postayla gönderir ---------- */
// Site sunucusuz çalıştığı için gönderimi FormSubmit (formsubmit.co, ücretsiz) yapar:
// form bilgileri FIRMA.eposta adresine tablo halinde bir e-posta olarak gelir, "Yanıtla" müşteriye gider.
// İLK GÖNDERİMDE FormSubmit bu adrese bir onay e-postası yollar. İçindeki "Activate Form" bağlantısına
// bir kez tıklanınca formlar çalışmaya başlar. O zamana kadar müşteriye hata ve doğrudan e-posta bağlantısı görünür.
const form = document.querySelector("#teklif-formu");
const FORM_SURESI = 15000;

if (form) {
  // urunler.html'den gelen ?urun=... model adını forma taşı
  const secilenUrun = new URLSearchParams(location.search).get("urun");
  if (secilenUrun) form.urun.value = secilenUrun;

  const durum = form.querySelector(".form-durum");
  const dugme = form.querySelector("[type=submit]");
  const dugmeMetni = dugme.textContent;
  const deger = (ad) => (form.elements[ad] ? form.elements[ad].value.trim() : "");

  // Hata olursa müşteri aynı bilgilerle doğrudan e-posta yazabilsin
  function dogrudanEposta(satirlar) {
    const konu = `Teklif talebi${deger("urun") ? `: ${deger("urun")}` : ""}`;
    const link = document.createElement("a");
    link.href = `mailto:${FIRMA.eposta}?subject=${encodeURIComponent(konu)}&body=${encodeURIComponent(satirlar.join("\n"))}`;
    link.textContent = FIRMA.eposta;
    return link;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!FIRMA.eposta) {
      durum.textContent = "E-posta adresi henüz tanımlanmadı. js/main.js dosyasındaki FIRMA bölümüne ekleyin.";
      return;
    }

    const alanlar = [
      ["Ad soyad", deger("ad")],
      ["Telefon", deger("telefon")],
      ["Firma", deger("firma")],
      ["Makine modeli", deger("urun")],
      ["Sac cinsi ve kalınlığı", deger("sac")],
      ["Parça ve üretim adedi", deger("aciklama")],
    ].filter(([, d]) => d);
    const satirlar = ["Merhaba, teklif almak istiyorum.", "", ...alanlar.map(([a, d]) => `${a}: ${d}`), `E-posta: ${deger("eposta")}`];

    const govde = {
      ...Object.fromEntries(alanlar),
      email: deger("eposta"), // FormSubmit bu alanı yanıt adresi yapar
      _subject: `Teklif talebi: ${deger("urun") || "punta kaynak makinesi"} (${deger("ad")})`,
      _template: "table",
      _captcha: "false",
      _honey: deger("_honey"),
    };

    dugme.disabled = true;
    dugme.textContent = "Gönderiliyor…";
    form.setAttribute("aria-busy", "true");
    durum.textContent = "";
    const iptal = new AbortController();
    const zamanlayici = setTimeout(() => iptal.abort(), FORM_SURESI);

    try {
      const yanit = await fetch(`https://formsubmit.co/ajax/${FIRMA.eposta.trim()}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(govde),
        signal: iptal.signal,
      });
      const sonuc = await yanit.json().catch(() => ({}));
      if (!yanit.ok || String(sonuc.success) !== "true") throw new Error(sonuc.message || `HTTP ${yanit.status}`);

      form.reset();
      durum.textContent = "Teşekkürler, talebiniz bize ulaştı. Size yazdığınız e-posta adresinden dönüş yapacağız.";
    } catch (hata) {
      console.warn("Teklif formu gönderilemedi:", hata.message);
      durum.textContent = "Talebiniz gönderilemedi. Bağlantınızı kontrol edip tekrar deneyin ya da bilgilerinizle doğrudan ";
      durum.append(dogrudanEposta(satirlar), " adresine yazın.");
    } finally {
      clearTimeout(zamanlayici);
      dugme.disabled = false;
      dugme.textContent = dugmeMetni;
      form.removeAttribute("aria-busy");
    }
  });
}
