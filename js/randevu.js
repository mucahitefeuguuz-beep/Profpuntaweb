/* ==========================================================
   RANDEVU TAKVİMİ (yalnızca iletisim.html, #randevu)
   Cam görünümlü takvim: gün, saat ve görüşme türü seçilir, talep e-postayla gelir.
   Gönderimi teklif formu gibi FormSubmit yapar (FIRMA.eposta, js/main.js).
   Müşteriye FormSubmit üzerinden otomatik "talebiniz alındı" e-postası gider.

   ÖNEMLİ: Bu bir talep formudur. Randevular hiçbir yere kaydedilmez, dolu saat bilinmez,
   aynı saate iki talep gelebilir. Kesin randevuyu firma, talebi aldıktan sonra müşteriye bildirir.
   ========================================================== */

// Seçilebilen saatler. Değiştirmek için bu listeyi düzenleyin (24 saat biçiminde).
const RANDEVU_SAATLERI = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];
// Bugünden kaç ay sonrasına kadar randevu istenebilir
const RANDEVU_ILERI_AY = 6;
const RANDEVU_SURESI = 15000;

(() => {
  const form = document.querySelector("#randevu-formu");
  if (!form || typeof FIRMA === "undefined") return;
  form.hidden = false;

  const kart = form.querySelector(".takvim");
  const ayBaslik = form.querySelector("#takvim-ay");
  const gunAlani = form.querySelector("[data-gunler]");
  const saatAlani = form.querySelector("[data-saatler]");
  const oncekiAy = form.querySelector('[data-ay="-1"]');
  const sonrakiAy = form.querySelector('[data-ay="1"]');
  const gorunumDugmeleri = form.querySelectorAll("[data-gorunum]");
  const ozet = form.querySelector("[data-ozet]");
  const zamanHata = form.querySelector("#r-zaman-hata");
  const notDugme = form.querySelector(".takvim-not-dugme");
  const notAlan = form.querySelector("#r-not-alan");
  const durum = form.querySelector(".randevu-durum");
  const gonder = form.querySelector("[type=submit]");
  const gonderMetni = gonder.textContent;
  const hareketAzalt = window.matchMedia("(prefers-reduced-motion: reduce)");
  const bilgiKart = form.querySelector(".randevu-bilgi");
  const tamamKart = form.querySelector(".randevu-tamam");

  // Ürün sayfalarındaki "Teklif İste" ve "Bu ürün için teklif al" model adını ?urun= ile getirir:
  // formun üstündeki satırda, bilgi kartında ve e-postada görünür. Adresten gelen metin yalnızca
  // textContent ile yazılır (HTML olarak yorumlanmaz).
  const urun = (new URLSearchParams(location.search).get("urun") || "").trim().slice(0, 120);
  const urunSatir = document.querySelector("[data-urun-satir]");
  const konuSatir = form.querySelector("[data-konu]");
  if (urun) {
    form.elements.urun.value = urun;
    urunSatir.querySelector("[data-urun-ad]").textContent = urun;
    urunSatir.hidden = false;
    konuSatir.textContent = `Teklif istenen ürün: ${urun}`;
    konuSatir.hidden = false;
  }

  // "Kaldır": ürün talepten çıkar, adres de ürünsüz hale gelir (yenileyince geri gelmesin)
  urunSatir.querySelector("[data-urun-kaldir]").addEventListener("click", () => {
    form.elements.urun.value = "";
    konuSatir.textContent = "";
    konuSatir.hidden = true;
    urunSatir.hidden = true;
    const adres = new URL(location.href);
    adres.searchParams.delete("urun");
    history.replaceState(history.state, "", adres);
    document.querySelector("#randevu-baslik").focus({ preventScroll: true });
  });

  /* ---------- Tarih yardımcıları (Türkçe adlar tarayıcının kendi Intl desteğinden) ---------- */
  const ayAdi = new Intl.DateTimeFormat("tr-TR", { month: "long" });
  const gunKisa = new Intl.DateTimeFormat("tr-TR", { weekday: "short" });
  const tamTarih = new Intl.DateTimeFormat("tr-TR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const kisaTarih = new Intl.DateTimeFormat("tr-TR", { day: "2-digit", month: "2-digit", year: "numeric" });

  const gunBasi = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const ayBasi = (d) => new Date(d.getFullYear(), d.getMonth(), 1);
  const gunEkle = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const ayEkle = (d, n) => new Date(d.getFullYear(), d.getMonth() + n, 1);
  const ayniGun = (a, b) => a && b && a.getTime() === b.getTime();
  const anahtar = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const buyukHarf = (m) => m.charAt(0).toLocaleUpperCase("tr-TR") + m.slice(1);

  const bugun = () => gunBasi(new Date());
  const sonGun = () => gunBasi(new Date(bugun().getFullYear(), bugun().getMonth() + RANDEVU_ILERI_AY + 1, 0));

  // Saat geçmiş mi? (yalnızca bugün için)
  function saatGecti(gun, saat) {
    if (!ayniGun(gun, bugun())) return false;
    const [s, d] = saat.split(":").map(Number);
    const an = new Date();
    return s * 60 + d <= an.getHours() * 60 + an.getMinutes();
  }
  const bosSaatVar = (gun) => RANDEVU_SAATLERI.some((s) => !saatGecti(gun, s));
  const gunSecilebilir = (gun) => gun >= bugun() && gun <= sonGun() && bosSaatVar(gun);

  function ilkSecilebilir(baslangic) {
    for (let d = gunBasi(baslangic), i = 0; i < 400; d = gunEkle(d, 1), i++) {
      if (gunSecilebilir(d)) return d;
    }
    return null;
  }

  /* ---------- Durum ---------- */
  let gorunenAy = ayBasi(bugun());
  let secili = ilkSecilebilir(bugun());
  let saat = null;
  let gorunum = "hafta";
  if (secili) gorunenAy = ayBasi(secili);

  /* ---------- Çizim ---------- */
  function ayCiz(yon) {
    ayBaslik.textContent = "";
    ayBaslik.append(buyukHarf(ayAdi.format(gorunenAy)));
    const yil = document.createElement("small");
    yil.textContent = gorunenAy.getFullYear();
    ayBaslik.append(yil);
    if (yon) {
      ayBaslik.classList.remove("ileri", "geri");
      void ayBaslik.offsetWidth;
      ayBaslik.classList.add(yon > 0 ? "ileri" : "geri");
    }
    oncekiAy.disabled = gorunenAy <= ayBasi(bugun());
    sonrakiAy.disabled = gorunenAy >= ayBasi(sonGun());
  }

  function gunDugmesi(gun, i) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "gun-dugme";
    b.setAttribute("role", "radio");
    b.dataset.tarih = anahtar(gun);
    b.style.setProperty("--i", i);
    b.textContent = gun.getDate();
    b.setAttribute("aria-label", tamTarih.format(gun));
    const acik = gunSecilebilir(gun);
    b.disabled = !acik;
    if (!acik) b.setAttribute("aria-label", `${tamTarih.format(gun)}, seçilemez`);
    if (ayniGun(gun, bugun())) b.classList.add("bugun");
    b.setAttribute("aria-checked", String(ayniGun(gun, secili)));
    b.tabIndex = -1;
    return b;
  }

  function gunleriCiz(yeni) {
    gunAlani.textContent = "";
    gunAlani.className = `takvim-gunler ${gorunum === "hafta" ? "serit" : "izgara"}${yeni ? " yeni" : ""}`;
    const ayGunSayisi = new Date(gorunenAy.getFullYear(), gorunenAy.getMonth() + 1, 0).getDate();

    if (gorunum === "ay") {
      // Pazartesi ile başlayan gün başlıkları ve ayın ilk gününe kadar boş hücreler
      for (let i = 0; i < 7; i++) {
        const e = document.createElement("span");
        e.className = "gun-etiket";
        e.setAttribute("aria-hidden", "true");
        e.textContent = buyukHarf(gunKisa.format(new Date(2024, 0, 1 + i)));
        gunAlani.append(e);
      }
      const bosluk = (gorunenAy.getDay() + 6) % 7;
      for (let i = 0; i < bosluk; i++) gunAlani.append(document.createElement("span"));
    }

    for (let g = 1; g <= ayGunSayisi; g++) {
      const gun = new Date(gorunenAy.getFullYear(), gorunenAy.getMonth(), g);
      const kutu = document.createElement("div");
      kutu.className = "gun";
      const etiket = document.createElement("span");
      etiket.className = "gun-etiket";
      etiket.setAttribute("aria-hidden", "true");
      etiket.textContent = buyukHarf(gunKisa.format(gun));
      kutu.append(etiket, gunDugmesi(gun, g));
      gunAlani.append(kutu);
    }
    sekmeSirasi();
  }

  // Klavyeyle gruba tek Tab durağı: seçili gün, yoksa ayın ilk seçilebilir günü
  function sekmeSirasi() {
    const dugmeler = [...gunAlani.querySelectorAll(".gun-dugme:not(:disabled)")];
    dugmeler.forEach((b) => { b.tabIndex = -1; });
    const hedef = dugmeler.find((b) => b.getAttribute("aria-checked") === "true") || dugmeler[0];
    if (hedef) hedef.tabIndex = 0;
  }

  function saatleriCiz(yeni) {
    saatAlani.textContent = "";
    saatAlani.classList.toggle("yeni", Boolean(yeni));
    if (!secili) {
      const p = document.createElement("p");
      p.className = "bos";
      p.textContent = "Önce bir gün seçin.";
      saatAlani.append(p);
      return;
    }
    RANDEVU_SAATLERI.forEach((s, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "saat-dugme";
      b.setAttribute("role", "radio");
      b.dataset.saat = s;
      b.style.setProperty("--i", i);
      b.textContent = s;
      const gecti = saatGecti(secili, s);
      b.disabled = gecti;
      b.setAttribute("aria-label", gecti ? `${s}, geçti` : s);
      b.setAttribute("aria-checked", String(s === saat));
      b.tabIndex = -1;
      saatAlani.append(b);
    });
    const acik = [...saatAlani.querySelectorAll(".saat-dugme:not(:disabled)")];
    const hedef = acik.find((b) => b.dataset.saat === saat) || acik[0];
    if (hedef) hedef.tabIndex = 0;
  }

  function ozetiYaz() {
    form.elements.tarih.value = secili ? anahtar(secili) : "";
    form.elements.saat.value = saat || "";
    ozet.textContent = secili
      ? `${tamTarih.format(secili)}${saat ? `, ${saat}` : " (saat seçin)"}`
      : "Gün ve saat seçin";
    if (secili && saat) zamanHata.hidden = true;
  }

  // Haftalık şeritte seçili günü ortaya kaydırır; sayfa dikeyde kaymaz
  function seridiKaydir(yumusak) {
    if (gorunum !== "hafta") return;
    const b = gunAlani.querySelector('[aria-checked="true"]') || gunAlani.querySelector(".gun-dugme:not(:disabled)");
    if (!b) return;
    const kutu = b.parentElement;
    const hedef = kutu.offsetLeft - (gunAlani.clientWidth - kutu.offsetWidth) / 2;
    gunAlani.scrollTo({ left: Math.max(0, hedef), behavior: yumusak && !hareketAzalt.matches ? "smooth" : "auto" });
  }

  function tumunuCiz(yon) {
    ayCiz(yon);
    gunleriCiz(Boolean(yon));
    saatleriCiz(false);
    ozetiYaz();
    requestAnimationFrame(() => seridiKaydir(Boolean(yon)));
  }

  /* ---------- Seçim ---------- */
  function gunSec(gun, odakla) {
    if (!gunSecilebilir(gun)) return;
    secili = gun;
    if (saat && saatGecti(gun, saat)) saat = null;
    if (gun.getMonth() !== gorunenAy.getMonth() || gun.getFullYear() !== gorunenAy.getFullYear()) {
      const yon = gun > gorunenAy ? 1 : -1;
      gorunenAy = ayBasi(gun);
      ayCiz(yon);
      gunleriCiz(true);
    } else {
      gunAlani.querySelectorAll(".gun-dugme").forEach((b) => {
        const secilen = b.dataset.tarih === anahtar(gun);
        b.setAttribute("aria-checked", String(secilen));
        b.classList.toggle("secildi", secilen);
      });
      sekmeSirasi();
    }
    saatleriCiz(true);
    ozetiYaz();
    seridiKaydir(true);
    if (odakla) gunAlani.querySelector(`[data-tarih="${anahtar(gun)}"]`)?.focus({ preventScroll: true });
  }

  function saatSec(s, odakla) {
    saat = s;
    saatAlani.querySelectorAll(".saat-dugme").forEach((b) => {
      const secilen = b.dataset.saat === s;
      b.setAttribute("aria-checked", String(secilen));
      b.classList.toggle("secildi", secilen);
      b.tabIndex = secilen ? 0 : -1;
    });
    ozetiYaz();
    if (odakla) saatAlani.querySelector(`[data-saat="${s}"]`)?.focus();
  }

  gunAlani.addEventListener("click", (e) => {
    const b = e.target.closest(".gun-dugme");
    if (!b || b.disabled) return;
    const [y, a, g] = b.dataset.tarih.split("-").map(Number);
    gunSec(new Date(y, a - 1, g), false);
  });

  saatAlani.addEventListener("click", (e) => {
    const b = e.target.closest(".saat-dugme");
    if (b && !b.disabled) saatSec(b.dataset.saat, false);
  });

  /* ---------- Klavye ---------- */
  // Günler: sol/sağ bir gün, yukarı/aşağı bir hafta, Home/End ayın ilk/son günü. Seçilemeyen günler atlanır.
  gunAlani.addEventListener("keydown", (e) => {
    const b = e.target.closest(".gun-dugme");
    if (!b) return;
    const [y, a, g] = b.dataset.tarih.split("-").map(Number);
    const simdi = new Date(y, a - 1, g);
    const adimlar = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 7, ArrowUp: -7 };
    let hedef = null;
    if (e.key in adimlar) {
      const adim = adimlar[e.key];
      hedef = gunEkle(simdi, adim);
      const yon = Math.sign(adim);
      while (hedef >= bugun() && hedef <= sonGun() && !gunSecilebilir(hedef)) hedef = gunEkle(hedef, yon);
    } else if (e.key === "Home") {
      hedef = ilkSecilebilir(new Date(Math.max(ayBasi(simdi), bugun())));
    } else if (e.key === "End") {
      hedef = new Date(simdi.getFullYear(), simdi.getMonth() + 1, 0);
      while (hedef >= bugun() && !gunSecilebilir(hedef)) hedef = gunEkle(hedef, -1);
    } else {
      return;
    }
    e.preventDefault();
    if (hedef && gunSecilebilir(hedef)) gunSec(hedef, true);
  });

  saatAlani.addEventListener("keydown", (e) => {
    const acik = [...saatAlani.querySelectorAll(".saat-dugme:not(:disabled)")];
    const i = acik.indexOf(e.target);
    if (i < 0) return;
    let j = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") j = (i + 1) % acik.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") j = (i - 1 + acik.length) % acik.length;
    else if (e.key === "Home") j = 0;
    else if (e.key === "End") j = acik.length - 1;
    if (j === null) return;
    e.preventDefault();
    saatSec(acik[j].dataset.saat, true);
  });

  /* ---------- Üst düğmeler ---------- */
  [oncekiAy, sonrakiAy].forEach((b) => b.addEventListener("click", () => {
    const yon = Number(b.dataset.ay);
    gorunenAy = ayEkle(gorunenAy, yon);
    tumunuCiz(yon);
  }));

  gorunumDugmeleri.forEach((b) => b.addEventListener("click", () => {
    gorunum = b.dataset.gorunum;
    gorunumDugmeleri.forEach((d) => d.setAttribute("aria-pressed", String(d === b)));
    gunleriCiz(true);
    requestAnimationFrame(() => seridiKaydir(false));
  }));

  form.querySelector("[data-bugun]").addEventListener("click", () => {
    const ilk = ilkSecilebilir(bugun());
    const yon = ilk && ayBasi(ilk) < gorunenAy ? -1 : 1;
    gorunenAy = ayBasi(ilk || bugun());
    if (ilk) secili = ilk;
    if (secili && saat && saatGecti(secili, saat)) saat = null;
    tumunuCiz(yon);
  });

  notDugme.addEventListener("click", () => {
    const acilacak = notAlan.hidden;
    notAlan.hidden = !acilacak;
    notDugme.setAttribute("aria-expanded", String(acilacak));
    if (acilacak) form.elements.not.focus();
  });

  /* ---------- Adımlar ----------
     Aynı yerde tek kart görünür: 1. takvim, 2. iletişim bilgileri, 3. onay.
     Geçişte odak yeni kartın başlığına (takvime dönerken "Talep oluştur"a) gider,
     kartın üstü ekranın dışında kaldıysa sayfa oraya kayar. */
  function adimaGec(hedef, odak) {
    [kart, bilgiKart, tamamKart].forEach((k) => {
      k.hidden = k !== hedef;
      k.classList.toggle("gecis", k === hedef);
    });
    odak.focus({ preventScroll: true });
    const ust = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    if (hedef.getBoundingClientRect().top < ust) {
      hedef.scrollIntoView({ behavior: hareketAzalt.matches ? "auto" : "smooth", block: "start" });
    }
  }

  // "Talep oluştur": gün ve saat seçildiyse bilgi kartına geçer
  form.querySelector("[data-devam]").addEventListener("click", () => {
    if (!(secili && saat)) {
      zamanUyarisi();
      return;
    }
    adimaGec(bilgiKart, bilgiKart.querySelector(".randevu-adim-baslik"));
  });

  // "Değiştir": takvime döner, seçim ve yazılanlar korunur
  form.querySelector("[data-geri]").addEventListener("click", () => {
    durum.textContent = "";
    adimaGec(kart, form.querySelector("[data-devam]"));
  });

  // Onaydan sonra "Yeni talep oluşturun": boş takvime döner
  form.querySelector("[data-yeni]").addEventListener("click", () => {
    adimaGec(kart, gunAlani.querySelector('.gun-dugme[tabindex="0"]') || form.querySelector("[data-devam]"));
  });

  function zamanUyarisi() {
    if (kart.hidden) adimaGec(kart, form.querySelector("[data-devam]"));
    zamanHata.textContent = secili ? "Bir saat seçin." : "Takvimden bir gün ve saat seçin.";
    zamanHata.hidden = false;
    const odak = secili
      ? saatAlani.querySelector(".saat-dugme:not(:disabled)")
      : gunAlani.querySelector(".gun-dugme:not(:disabled)");
    odak?.focus();
  }

  /* ---------- Doğrulama ---------- */
  const deger = (ad) => (form.elements[ad] ? form.elements[ad].value.trim() : "");
  const KONTROLLER = {
    ad: [(v) => v.length > 0, "Adınızı yazın."],
    soyad: [(v) => v.length > 0, "Soyadınızı yazın."],
    telefon: [(v) => v.replace(/\D/g, "").length >= 10, "Telefon numaranızı alan koduyla yazın (en az 10 rakam)."],
    eposta: [(v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), "Geçerli bir e-posta adresi yazın."],
  };

  function alanKontrol(ad) {
    const [gecerli, mesaj] = KONTROLLER[ad];
    const alan = form.elements[ad];
    const hata = form.querySelector(`#${alan.id}-hata`);
    const tamam = gecerli(deger(ad));
    alan.setAttribute("aria-invalid", String(!tamam));
    hata.textContent = tamam ? "" : mesaj;
    hata.hidden = tamam;
    return tamam;
  }

  // Hata yazan alan, düzeltildiği anda (yazarken) temizlenir. Odaktan çıkınca yeni hata gösterilmez:
  // hata satırı kaybolup düğme yer değiştirirse ziyaretçinin "Gönder" tıklaması boşa gitmesin.
  Object.keys(KONTROLLER).forEach((ad) => {
    form.elements[ad].addEventListener("input", () => {
      if (form.elements[ad].getAttribute("aria-invalid") === "true" && KONTROLLER[ad][0](deger(ad))) alanKontrol(ad);
    });
  });

  /* ---------- Gönderim ---------- */
  function dogrudanEposta(satirlar, konu) {
    const link = document.createElement("a");
    link.href = `mailto:${FIRMA.eposta}?subject=${encodeURIComponent(konu)}&body=${encodeURIComponent(satirlar.join("\n"))}`;
    link.textContent = FIRMA.eposta;
    return link;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    durum.textContent = "";

    const hatali = Object.keys(KONTROLLER).filter((ad) => !alanKontrol(ad));
    if (!(secili && saat)) {
      zamanUyarisi();
      return;
    }
    if (hatali.length) {
      form.elements[hatali[0]].focus();
      return;
    }
    // Sayfa uzun süre açık kaldıysa seçilen saat geçmiş olabilir
    if (!gunSecilebilir(secili) || saatGecti(secili, saat)) {
      saat = null;
      tumunuCiz(0);
      adimaGec(kart, saatAlani.querySelector('.saat-dugme[tabindex="0"]') || form.querySelector("[data-devam]"));
      zamanHata.textContent = "Seçtiğiniz saat geçti. Başka bir saat seçin.";
      zamanHata.hidden = false;
      return;
    }
    if (!FIRMA.eposta) {
      durum.textContent = "E-posta adresi henüz tanımlanmadı. js/main.js dosyasındaki FIRMA bölümüne ekleyin.";
      return;
    }

    const tarihMetni = tamTarih.format(secili);
    const tur = form.elements.tur.value;
    const adSoyad = `${deger("ad")} ${deger("soyad")}`;
    const alanlar = [
      ["Ad", deger("ad")],
      ["Soyad", deger("soyad")],
      ["Telefon", deger("telefon")],
      ["Firma", deger("firma")],
      ["Teklif istenen ürün", deger("urun")],
      ["Görüşme türü", tur],
      ["Tarih", tarihMetni],
      ["Saat", saat],
      ["Not", deger("not")],
    ].filter(([, d]) => d);
    const konu = `Randevu talebi: ${kisaTarih.format(secili)} ${saat}, ${tur}${deger("urun") ? `, ${deger("urun")}` : ""} (${adSoyad})`;
    const satirlar = ["Merhaba, görüşme randevusu istiyorum.", "", ...alanlar.map(([a, d]) => `${a}: ${d}`), `E-posta: ${deger("eposta")}`];

    const govde = {
      ...Object.fromEntries(alanlar),
      email: deger("eposta"), // FormSubmit bu alanı yanıt adresi yapar ve otomatik yanıtı buraya gönderir
      _subject: konu,
      _template: "table",
      _captcha: "false",
      _honey: deger("_honey"),
      _autoresponse: `Merhaba ${deger("ad")}, ${tarihMetni} saat ${saat} için ${tur.toLocaleLowerCase("tr-TR")} talebiniz Profcu Punta'ya ulaştı. Bu henüz kesin bir randevu değildir: uygunluğu kontrol edip size dönüş yapacağız.`,
    };

    gonder.disabled = true;
    gonder.textContent = "Gönderiliyor…";
    form.setAttribute("aria-busy", "true");
    const iptal = new AbortController();
    const zamanlayici = setTimeout(() => iptal.abort(), RANDEVU_SURESI);

    try {
      const yanit = await fetch(`https://formsubmit.co/ajax/${FIRMA.eposta.trim()}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(govde),
        signal: iptal.signal,
      });
      const sonuc = await yanit.json().catch(() => ({}));
      if (!yanit.ok || String(sonuc.success) !== "true") throw new Error(sonuc.message || `HTTP ${yanit.status}`);

      tamamKart.querySelector("[data-tamam-metin]").textContent = `Teşekkürler ${deger("ad")}, ${tarihMetni} saat ${saat} için talebinizi aldık. Bu henüz kesin bir randevu değildir: uygunluğu kontrol edip size dönüş yapacağız. Talebinizin bir özeti e-posta adresinize de gönderildi.`;
      form.reset();
      Object.keys(KONTROLLER).forEach((ad) => form.elements[ad].removeAttribute("aria-invalid"));
      notAlan.hidden = true;
      notDugme.setAttribute("aria-expanded", "false");
      saat = null;
      secili = ilkSecilebilir(bugun());
      gorunenAy = ayBasi(secili || bugun());
      tumunuCiz(0);
      adimaGec(tamamKart, tamamKart.querySelector(".randevu-adim-baslik"));
    } catch (hata) {
      console.warn("Randevu talebi gönderilemedi:", hata.message);
      durum.textContent = "Talebiniz gönderilemedi. Bağlantınızı kontrol edip tekrar deneyin ya da bilgilerinizle doğrudan ";
      durum.append(dogrudanEposta(satirlar, konu), " adresine yazın.");
    } finally {
      clearTimeout(zamanlayici);
      gonder.disabled = false;
      gonder.textContent = gonderMetni;
      form.removeAttribute("aria-busy");
    }
  });

  tumunuCiz(0);
})();
