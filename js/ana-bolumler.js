/* ==========================================================
   ANA SAYFA ALT BÖLÜMLERİ VE LOGO - yalnızca index.html yükler
   1. Neden: kaydırılan veya üstüne gelinen maddenin karesini vitrinde gösterir
   2. Süreç: ray kaydırdıkça bordo dolar
   3. Uygulama alanları: modelin güç ve kol boyunu js/urunler.js'ten yazar
   4. Logo: basınca yazısı simgeye katlanır, yeniden basınca açılır
   Görünüm css/ana-sayfa.css içindedir. Bu dosya çalışmazsa içerik eksiksiz ve ray dolu görünür.
   ========================================================== */
(() => {
  const sinirla = (n) => Math.min(Math.max(n, 0), 1);

  // Bölüm ekrandayken kaydırmada en fazla karede bir kez çalıştırır
  function izle(bolum, guncelle) {
    let gorunur = false;
    let sirada = false;
    const iste = () => {
      if (!gorunur || sirada) return;
      sirada = true;
      requestAnimationFrame(() => { sirada = false; guncelle(); });
    };
    new IntersectionObserver(([g]) => { gorunur = g.isIntersecting; iste(); }, { rootMargin: "20% 0px" }).observe(bolum);
    addEventListener("scroll", iste, { passive: true });
    addEventListener("resize", iste);
    guncelle();
  }

  /* ---------- 1. Neden vitrini ---------- */
  const neden = document.querySelector(".neden");
  if (neden) {
    const vitrin = neden.querySelector(".neden-vitrin");
    const maddeler = [...neden.querySelectorAll(".maddeler li")];
    const gruplar = [maddeler, [...vitrin.querySelectorAll("img")], [...vitrin.querySelectorAll(".neden-yazi span")]];
    const genis = matchMedia("(min-width: 900px)");
    let kaydirilan = 0;
    let gosterilen = 0;
    let uzerindeki = -1; // farenin altındaki madde; varken kaydırma vitrini başka kareye geçirmez

    const goster = (sira) => {
      if (sira === gosterilen) return;
      gosterilen = sira;
      gruplar.forEach((grup) => grup.forEach((el, i) => el.toggleAttribute("data-aktif", i === sira)));
    };
    izle(neden, () => {
      // Geniş ekranda ekranın ortası, telefonda vitrinin altında kalan alanın üst kısmı okunan yerdir
      const alt = genis.matches ? 0 : vitrin.getBoundingClientRect().bottom;
      const cizgi = genis.matches ? innerHeight * 0.55 : alt + (innerHeight - alt) * 0.4;
      kaydirilan = Math.max(maddeler.findLastIndex((m) => m.getBoundingClientRect().top <= cizgi), 0);
      goster(uzerindeki < 0 ? kaydirilan : uzerindeki);
    });
    maddeler.forEach((madde, i) => {
      madde.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") goster(uzerindeki = i); });
      madde.addEventListener("pointerleave", (e) => {
        if (e.pointerType !== "mouse") return;
        uzerindeki = -1;
        goster(kaydirilan);
      });
    });
  }

  /* ---------- 2. Süreç rayı ---------- */
  const ray = document.querySelector(".ray");
  if (ray) {
    const adimlar = [...ray.children];
    const azalt = matchMedia("(prefers-reduced-motion: reduce)");
    izle(ray, () => {
      const cizgi = innerHeight * 0.62;
      const basamakli = parseFloat(getComputedStyle(adimlar[1]).marginLeft) > 0;
      // Önce hepsi ölçülür, sonra yazılır: tarayıcı sayfayı her adımda yeniden dizmez
      const oranlar = adimlar.map((a) => { const k = a.getBoundingClientRect(); return azalt.matches ? 1 : (cizgi - k.top) / k.height; });
      adimlar.forEach((adim, i) => {
        const oran = oranlar[i];
        const dikeyPay = basamakli ? 0.7 : 1;
        adim.style.setProperty("--d", sinirla(oran / dikeyPay).toFixed(3));
        adim.style.setProperty("--y", basamakli ? sinirla((oran - dikeyPay) / (1 - dikeyPay)).toFixed(3) : "1");
        adim.toggleAttribute("data-bekliyor", i > 0 ? oranlar[i - 1] < 1 : oran <= 0);
      });
    });
    azalt.addEventListener("change", () => dispatchEvent(new Event("resize")));
  }

  /* ---------- 3. Uygulama alanlarındaki model değerleri ---------- */
  if (typeof URUNLER !== "undefined") {
    document.querySelectorAll(".alan-deger").forEach((el) => {
      const oz = URUNLER.find((u) => u.id === el.dataset.model)?.ozellikler;
      if (!oz) return;
      const deger = [/kVA/.test(oz.guc) && oz.guc, /\d.*mm/.test(oz.kol) && `${oz.kol} kol`].filter(Boolean).join(", ");
      if (!deger) return;
      el.textContent = deger;
      el.hidden = false;
    });
  }

  /* ---------- 4. Üst menüdeki logo ---------- */
  const logo = document.querySelector(".logo-dugme");
  logo?.addEventListener("click", () => {
    const acik = logo.getAttribute("aria-expanded") !== "true";
    logo.setAttribute("aria-expanded", acik);
    logo.setAttribute("aria-label", `Profcu Punta Makine: logo yazısını ${acik ? "gizle" : "göster"}`);
  });
})();
