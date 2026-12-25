/* KONUM KARTI: framer-motion'daki yay (spring) hareketinin aynısı */
(() => {
  const azalt = matchMedia('(prefers-reduced-motion:reduce)').matches;
  document.querySelectorAll('.lm').forEach((lm) => {
    const kart = lm.querySelector('.lm-kart');
    lm.querySelector('.lm-konum').textContent = lm.dataset.konum || '';
    lm.querySelector('.lm-koordinat').textContent = lm.dataset.koordinat || '';

    const yay = (x, k, c) => ({ x, hedef: x, v: 0, k, c });
    const w = yay(240, 400, 35), h = yay(140, 400, 35), rx = yay(0, 300, 30), ry = yay(0, 300, 30);
    const hepsi = [w, h, rx, ry];
    let son = 0, kare = 0;

    const ciz = () => {
      kart.style.width = w.x + 'px';
      kart.style.height = h.x + 'px';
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
    const degistir = () => {
      const acik = lm.classList.toggle('acik');
      kart.setAttribute('aria-expanded', String(acik));
      w.hedef = acik ? 360 : 240;
      h.hedef = acik ? 280 : 140;
      baslat();
    };

    lm.addEventListener('mousemove', (e) => {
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
  });
})();
