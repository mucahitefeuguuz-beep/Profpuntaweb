/* KONUM KARTI (yalnızca iletisim.html): framer-motion'daki yay (spring) hareketinin aynısı.
   Kaynağı konum-karti-birebir/konum.js. Sitede kart takvimle aynı boyda olduğu için
   genişlik/yükseklik yayı kaldırıldı (ölçü css/style.css 10. bölümden gelir); fareyle eğilme aynı.
   Kart görünür olunca çizim harita bir kez kendiliğinden açılır. Tıklayınca (Enter/boşluk) kartın içine
   data-koordinat noktasında Google haritası yüklenir (anahtar gerekmez; Google'a istek yalnızca tıklanınca gider).
   1000 px ve üstünde takvimin yanında durur ve takvimin yüksekliğini alır (--lm-yukseklik). */
(() => {
  const azalt = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const genis = matchMedia('(min-width:1000px)');
  document.querySelectorAll('.lm').forEach((lm) => {
    const kart = lm.querySelector('.lm-kart');
    lm.querySelector('.lm-konum').textContent = lm.dataset.konum || '';
    lm.querySelector('.lm-koordinat').textContent = lm.dataset.koordinat || '';

    const yay = (x, k, c) => ({ x, hedef: x, v: 0, k, c });
    const rx = yay(0, 300, 30), ry = yay(0, 300, 30);
    const hepsi = [rx, ry];
    let son = 0, kare = 0;

    const ciz = () => {
      kart.style.transform = `rotateX(${rx.x}deg) rotateY(${ry.x}deg)`;
    };
    const adim = (t) => {
      let dt = Math.min((t - son) / 1000, 0.05);
      son = t;
      for (; dt > 0; dt -= 0.002) {
        const s = Math.min(dt, 0.002);
        hepsi.forEach((y) => { y.v += (y.k * (y.hedef - y.x) - y.c * y.v) * s; y.x += y.v * s; });
      }
      const bitti = hepsi.every((y) => Math.abs(y.hedef - y.x) < 0.01 && Math.abs(y.v) < 0.01);
      if (bitti) hepsi.forEach((y) => { y.x = y.hedef; y.v = 0; });
      ciz();
      kare = bitti ? 0 : requestAnimationFrame(adim);
    };
    const baslat = () => {
      if (azalt) { hepsi.forEach((y) => { y.x = y.hedef; }); ciz(); return; }
      if (!kare) { son = performance.now(); kare = requestAnimationFrame(adim); }
    };
    const sinir = (n) => Math.max(-8, Math.min(8, n * 0.16));
    const ayarla = (acik) => {
      lm.classList.toggle('acik', acik);
      kart.setAttribute('aria-expanded', String(acik));
    };
    // "41.0857° N, 28.7861° E" → "41.0857,28.7861" (güney ve batı eksi)
    const nokta = () => {
      const p = [...(lm.dataset.koordinat || '').matchAll(/(-?\d+(?:\.\d+)?)\s*°?\s*([NSEWKGDB])?/gi)];
      if (p.length < 2) return '';
      return p.slice(0, 2).map(([, n, y]) => (/[SWGB]/i.test(y || '') ? -Math.abs(n) : Number(n))).join(',');
    };
    const yer = nokta() || lm.dataset.konum || '';
    // Ad, kartta görünen yazıyla başlar (sesli komutla "İstanbul Başakşehir…" denince bulunsun), ardından ne yaptığı gelir
    const gorunen = [lm.dataset.konum, lm.dataset.koordinat].filter(Boolean).join(' ');
    if (yer) kart.setAttribute('aria-label', `${gorunen || yer}. Google Haritalar'da gösterin`);

    let harita = null;
    const haritaAc = () => {
      if (harita || !yer) return;
      ayarla(true);
      rx.hedef = ry.hedef = 0; baslat();
      harita = document.createElement('iframe');
      harita.className = 'lm-gmap';
      harita.title = `Profcu Punta konumu, Google Haritalar: ${lm.dataset.konum || yer}`;
      harita.referrerPolicy = 'no-referrer-when-downgrade';
      harita.allowFullscreen = true;
      harita.src = `https://maps.google.com/maps?q=${encodeURIComponent(yer)}&hl=tr&z=16&output=embed`;
      harita.addEventListener('load', () => lm.classList.add('harita-acik'), { once: true });

      // Adres ve yol tarifi: telefonda Google Haritalar uygulamasını açar
      const adres = (typeof FIRMA !== 'undefined' && FIRMA.adres) || lm.dataset.konum || '';
      const bilgi = document.createElement('div');
      bilgi.className = 'lm-gmap-bilgi';
      const yazi = document.createElement('span');
      yazi.textContent = adres;
      const tarif = document.createElement('a');
      tarif.href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(yer)}`;
      tarif.target = '_blank';
      tarif.rel = 'noopener';
      tarif.textContent = 'Yol tarifi al';
      if (adres) bilgi.append(yazi);
      bilgi.append(tarif);
      bilgi.addEventListener('click', (e) => e.stopPropagation());
      kart.append(harita, bilgi);
    };
    const degistir = haritaAc;

    lm.addEventListener('mousemove', (e) => {
      if (azalt || harita) return;
      const r = lm.getBoundingClientRect();
      rx.hedef = -sinir(e.clientY - r.top - r.height / 2);
      ry.hedef = sinir(e.clientX - r.left - r.width / 2);
      baslat();
    });
    lm.addEventListener('mouseleave', () => { rx.hedef = ry.hedef = 0; baslat(); });
    lm.addEventListener('click', degistir);
    kart.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); degistir(); }
    });

    // Görününce bir kez aç: büyük kart boş durmasın, harita çizilerek gelsin
    if ('IntersectionObserver' in window) {
      const gozcu = new IntersectionObserver((girdiler) => {
        if (girdiler.some((g) => g.isIntersecting)) { ayarla(true); gozcu.disconnect(); }
      }, { threshold: 0.4 });
      gozcu.observe(kart);
    } else {
      ayarla(true);
    }

    // Takvimle aynı yükseklik (yalnızca yan yana dururken). Takvim gizliyken (bilgi adımı) son ölçü kalır.
    const takvim = lm.parentElement.querySelector('.takvim');
    if (takvim && 'ResizeObserver' in window) {
      const olc = () => {
        if (!genis.matches) { lm.style.removeProperty('--lm-yukseklik'); return; }
        if (takvim.offsetHeight) lm.style.setProperty('--lm-yukseklik', `${takvim.offsetHeight}px`);
      };
      new ResizeObserver(olc).observe(takvim);
      genis.addEventListener('change', olc);
      olc();
    }
  });
})();
