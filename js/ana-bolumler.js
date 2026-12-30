/* ==========================================================
   ANA SAYFA ALT BÖLÜMLERİ VE LOGO - yalnızca index.html yükler
   1. Neden: kaydırılan veya üstüne gelinen maddenin karesini vitrinde gösterir
   2. Süreç: ray kaydırdıkça bordo dolar
   3. Logo: basınca yazısı simgeye katlanır, yeniden basınca açılır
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
    let uzerindeki = -1; // farenin altındaki veya klavyeyle seçilen madde; varken kaydırma vitrini başka kareye geçirmez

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
    const birak = () => { uzerindeki = -1; goster(kaydirilan); };
    maddeler.forEach((madde, i) => {
      madde.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") goster(uzerindeki = i); });
      madde.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") birak(); });
      madde.addEventListener("focus", () => { if (madde.matches(":focus-visible")) goster(uzerindeki = i); });
      madde.addEventListener("blur", birak);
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

  /* ---------- 3. Üst menüdeki logo ---------- */
  // Durumu ekran okuyucuya aria-expanded bildirir; adı hep "PROFCU" kalır
  document.addEventListener("click", (e) => {
    const logo = e.target.closest(".logo-dugme");
    logo?.setAttribute("aria-expanded", logo.getAttribute("aria-expanded") !== "true");
  });
})();
