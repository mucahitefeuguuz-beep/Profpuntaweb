/* ==========================================================
   PUNTA SAHNESİ (yalnızca index.html, "Neden Profcu Punta?" başlığının altında)
   Saf <canvas> + JavaScript: bakır pnömatik piston ve kollar, bakır üst elektrot, sabit alt elektrot, üst üste binmiş
   iki fırçalanmış çelik sac, akkor kaynak çekirdeği ('lighter'), yerçekimli kıvılcım parçacıkları,
   kalıcı kaynak izleri ve kaynak anında mikro titreşim.

   Sahne 400 × 260 birimlik mantıksal alanda çizilir, cihazın piksel yoğunluğuna (devicePixelRatio) göre
   ölçeklenir. Döngü 3,4 sn: in (hızlı), tok temas, sıkıştır ve kaynat, yumuşak kalk, sac bir adım kayar.
   Hareketi azalt açıkken tek bir durağan kare çizilir. Ekran dışındayken ve durdurulunca çizim durur.
   Sahne, ekrana 400 px yaklaşınca kurulur (doku ve ilk çizim açılışı yavaşlatmasın, telefonda giriş beklemesin).
   ========================================================== */
function puntaSahnesiniKur() {
  const sahne = document.querySelector(".punta-sahne");
  const tuval = sahne && sahne.querySelector(".sahne-tuval");
  const ctx = tuval && tuval.getContext && tuval.getContext("2d");
  if (!ctx) return;
  const dugme = sahne.querySelector(".sahne-dur");
  const azalt = matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Renkler (sahneye özel; sitenin genel renkleri css/style.css :root içinde) ---------- */
  const RENK = {
    zemin: "#11151D",
    izgara: "rgba(255,255,255,0.035)",
    izgaraKalin: "rgba(255,255,255,0.07)",
    bakir: ["#5C2A14", "#C87137", "#FFD1A9", "#8B431E", "#3B180A"],
    bakirUst: ["#7A3A1C", "#E0935A", "#FFE2C6", "#A65428", "#4A1F0C"],
    // Makine gövdesi de bakır (piston, mil, kollar, kelepçe): gerçekte akım taşıyan parçalar bakırdır.
    // Gövde biraz koyu, mil parlak; elektrotla karışmasın diye tonları ayrı. Yalnızca saclar çelik.
    bakirKoyu: ["#3B180A", "#7A3A1C", "#C27A48", "#6B3216", "#2A1006"],
    bakirParlak: ["#6A3017", "#D88A50", "#FFE6CC", "#9C4D22", "#43190A"],
    kolUst: "#B8693A", kolAlt: "#3B180A", kolYuz: "#A85E32", kolKenar: "rgba(255,214,170,0.35)",
    sacUstArka: "#7E848D",
    sacUstOn: "#B4BAC3",
    sacAltArka: "#6C727B",
    sacAltOn: "#9BA1AA",
    sacOnYuz: ["#5A6069", "#2C3036"],
    golge: "rgba(0,0,0,0.5)",
  };
  // Isı rengi: 0 soğuk koyu kırmızı → 1 beyaz-sarı akkor
  const ISI = [[0, 60, 6, 2], [0.22, 140, 18, 6], [0.45, 225, 64, 16], [0.7, 255, 156, 46], [0.88, 255, 222, 128], [1, 255, 250, 232]];
  const isiRengi = (h, a = 1) => {
    h = Math.max(0, Math.min(1, h));
    let i = 1;
    while (i < ISI.length - 1 && ISI[i][0] < h) i++;
    const [h0, r0, g0, b0] = ISI[i - 1], [h1, r1, g1, b1] = ISI[i];
    const t = (h - h0) / (h1 - h0 || 1);
    return `rgba(${Math.round(r0 + (r1 - r0) * t)},${Math.round(g0 + (g1 - g0) * t)},${Math.round(b0 + (b1 - b0) * t)},${a})`;
  };

  /* ---------- Geometri (mantıksal birim) ---------- */
  const G = 400, Y = 260;
  const ON_Y = 176;          // alt sacın ön üst kenarı
  const DERIN = 40;          // sacın derinliğinin ekrandaki yüksekliği
  const EGIM = 26;           // derinlikte sağa kayma (perspektif)
  const ALT_KALIN = 6, UST_KALIN = 5;
  const UST_ON_Z = 0.45;     // üst sacın ön kenarı (bindirme çizgisi)
  const KAYNAK_Z = 0.72;     // kaynağın derinliği
  const EKSEN = 200 + KAYNAK_Z * EGIM;                      // elektrot ekseni x
  const YUZEY = ON_Y - KAYNAK_Z * DERIN - UST_KALIN;        // kaynak noktasında üst sac yüzeyi
  const ADIM = 52;           // punta aralığı
  const UC_KAPALI = 17, UC_ACIK = -16;                     // üst elektrot kayması (temas / açık)
  const DONGU = 3400;
  const ZAMAN = { in: 380, temas: 520, akimBas: 600, akimSon: 1150, kalk: 1500, kalkSon: 2400, kay: 2450, kaySon: 3000 };

  const sy = (z, h = 0) => ON_Y - z * DERIN - h;            // derinlik z, yükseklik h → ekran y
  const sx = (x, z) => x + z * EGIM;

  /* ---------- Fırçalanmış çelik dokusu (bir kez, ekran dışı tuvalde) ---------- */
  const DOKU_G = 400, DOKU_Y = 60, DOKU_O = 3;
  const doku = document.createElement("canvas");
  doku.width = DOKU_G * DOKU_O; doku.height = DOKU_Y * DOKU_O;
  (() => {
    const d = doku.getContext("2d");
    d.scale(DOKU_O, DOKU_O);
    let tohum = 7;
    const rnd = () => ((tohum = (tohum * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 900; i++) {
      const y = rnd() * DOKU_Y, x = rnd() * DOKU_G, u = 30 + rnd() * 260;
      d.strokeStyle = rnd() < 0.55 ? `rgba(255,255,255,${0.04 + rnd() * 0.1})` : `rgba(0,0,0,${0.05 + rnd() * 0.12})`;
      d.lineWidth = 0.3 + rnd() * 0.5;
      d.beginPath();
      // Dikiş yeri görünmesin diye çizgi sağdan taşarsa soldan devam eder
      d.moveTo(x, y); d.lineTo(x + u, y);
      if (x + u > DOKU_G) { d.moveTo(x - DOKU_G, y); d.lineTo(x + u - DOKU_G, y); }
      d.stroke();
    }
  })();

  /* ---------- Durum ---------- */
  let olcek = 1, zaman = 0, sacTaban = 0, sacX = 0, uc = UC_ACIK, isi = 0, akim = false, sarsX = 0, sarsY = 0;
  let izler = [1, 2, 3, 4].map((k) => ({ x: EKSEN - k * ADIM, isi: 0 }));   // x: sac koordinatında
  let parcaciklar = [];
  let sonIz = null;

  const kolay = {
    inKub: (t) => t * t * t,
    icDisSin: (t) => 0.5 - Math.cos(Math.PI * t) / 2,
    icDisKub: (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2),
  };
  const oran = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));

  function kivilcimAt(sayi) {
    for (let i = 0; i < sayi; i++) {
      const sag = Math.random() < 0.5;
      const aci = (sag ? 0 : Math.PI) + (sag ? -1 : 1) * (Math.random() * 0.85) * (Math.random() < 0.8 ? 1 : -0.35);
      const hiz = 90 + Math.random() * 260;
      parcaciklar.push({
        x: EKSEN + (sag ? 1 : -1) * (6 + Math.random() * 5),
        y: YUZEY + 2 + Math.random() * 3,
        vx: Math.cos(aci) * hiz,
        vy: Math.sin(aci) * hiz - 40 - Math.random() * 90,
        yas: 0,
        omur: 0.45 + Math.random() * 0.85,
        sekti: false,
      });
    }
    if (parcaciklar.length > 420) parcaciklar.splice(0, parcaciklar.length - 420);
  }

  /* ---------- Güncelleme ---------- */
  function guncelle(dt) {
    const onceki = zaman;
    zaman = (zaman + dt * 1000) % DONGU;
    const t = zaman;
    if (t < onceki) { sacTaban -= ADIM; }   // döngü başı: sac bir adım ileride kaldı

    // Üst elektrot: hızlı in, tok temas (sönümlü titreşim), bekle, yumuşak kalk
    if (t < ZAMAN.in) uc = UC_ACIK + (UC_KAPALI + 2 - UC_ACIK) * kolay.inKub(t / ZAMAN.in);
    else if (t < ZAMAN.kalk) { const s = (t - ZAMAN.in) / 1000; uc = UC_KAPALI + 2 * Math.exp(-32 * s) * Math.cos(62 * s); }
    else if (t < ZAMAN.kalkSon) uc = UC_KAPALI + (UC_ACIK - UC_KAPALI) * kolay.icDisSin(oran(t, ZAMAN.kalk, ZAMAN.kalkSon));
    else uc = UC_ACIK;

    // Sac ilerlemesi
    sacX = sacTaban - ADIM * kolay.icDisKub(oran(t, ZAMAN.kay, ZAMAN.kaySon));

    // Kaynak akımı
    const akimVar = t >= ZAMAN.akimBas && t < ZAMAN.akimSon;
    if (akimVar && !akim) {
      sonIz = { x: EKSEN - sacX, isi: 0 };
      izler.push(sonIz);
      kivilcimAt(46);
    }
    akim = akimVar;
    if (akim) {
      isi += (0.88 + Math.random() * 0.12 - isi) * Math.min(1, dt * 14);
      if (Math.random() < dt * 150) kivilcimAt(1 + (Math.random() * 3) | 0);
      sarsX = (Math.random() * 2 - 1) * 1.5;
      sarsY = (Math.random() * 2 - 1) * 1;
    } else {
      isi *= Math.exp(-1.35 * dt);
      sarsX = sarsY = 0;
    }
    if (sonIz) sonIz.isi = isi > 0.015 ? isi : 0;
    izler = izler.filter((iz) => iz.x + sacX > -40);

    // Kıvılcımlar: yerçekimi, sürtünme, sac yüzeyinde bir kez seker
    const zemin = YUZEY + 10;
    parcaciklar.forEach((p) => {
      p.yas += dt;
      p.vy += 720 * dt;
      p.vx *= Math.exp(-1.6 * dt);
      p.vy *= Math.exp(-0.6 * dt);
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (!p.sekti && p.vy > 0 && p.y > zemin && p.y < zemin + 12) {
        p.y = zemin; p.vy *= -0.32; p.vx *= 0.65; p.sekti = true;
      }
    });
    parcaciklar = parcaciklar.filter((p) => p.yas < p.omur && p.y < Y + 20 && p.x > -20 && p.x < G + 20);
  }

  /* ---------- Çizim yardımcıları ---------- */
  function silindirBoya(x0, x1, renkler) {
    const g = ctx.createLinearGradient(x0, 0, x1, 0);
    const duraklar = [0, 0.26, 0.44, 0.7, 1];
    renkler.forEach((r, i) => g.addColorStop(duraklar[i], r));
    return g;
  }
  function silindir(cx, ust, alt, yaricap, renkler, kapakRenkler) {
    ctx.fillStyle = silindirBoya(cx - yaricap, cx + yaricap, renkler);
    ctx.fillRect(cx - yaricap, ust, yaricap * 2, alt - ust);
    if (kapakRenkler) {
      ctx.fillStyle = silindirBoya(cx - yaricap, cx + yaricap, kapakRenkler);
      ctx.beginPath(); ctx.ellipse(cx, ust, yaricap, yaricap * 0.28, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
  function dortgen(a, b, c, d) { ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.lineTo(...c); ctx.lineTo(...d); ctx.closePath(); }

  function zeminCiz() {
    ctx.fillStyle = RENK.zemin;
    ctx.fillRect(-10, -10, G + 20, Y + 20);
    ctx.lineWidth = 0.5;
    for (let x = 0; x <= G; x += 20) {
      ctx.strokeStyle = x % 100 === 0 ? RENK.izgaraKalin : RENK.izgara;
      ctx.beginPath(); ctx.moveTo(x + 0.25, 0); ctx.lineTo(x + 0.25, Y); ctx.stroke();
    }
    for (let y = 0; y <= Y; y += 20) {
      ctx.strokeStyle = y % 100 === 0 ? RENK.izgaraKalin : RENK.izgara;
      ctx.beginPath(); ctx.moveTo(0, y + 0.25); ctx.lineTo(G, y + 0.25); ctx.stroke();
    }
    const v = ctx.createRadialGradient(G / 2, Y * 0.55, 60, G / 2, Y * 0.55, 300);
    v.addColorStop(0, "rgba(0,0,0,0)");
    v.addColorStop(1, "rgba(0,0,0,0.55)");
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, G, Y);
  }

  function altElektrot() {
    // Sabit alt elektrot: sacın altından gelen bakır tutucu, çelik kelepçe, alt kol
    silindir(EKSEN, ON_Y - 10, 232, 15, RENK.bakir);
    ctx.fillStyle = silindirBoya(EKSEN - 18, EKSEN + 18, RENK.bakirKoyu);
    ctx.fillRect(EKSEN - 18, 204, 36, 9);
    // Alt kol: üst yüzü ve ön yüzü
    const kolSol = EKSEN - 34, kolUst = 230;
    ctx.fillStyle = RENK.kolYuz;
    dortgen([kolSol, kolUst], [G + 20, kolUst], [G + 28, kolUst - 7], [kolSol + 8, kolUst - 7]); ctx.fill();
    const on = ctx.createLinearGradient(0, kolUst, 0, kolUst + 22);
    on.addColorStop(0, RENK.kolUst); on.addColorStop(1, RENK.kolAlt);
    ctx.fillStyle = on;
    ctx.fillRect(kolSol, kolUst, G + 20 - kolSol, 22);
    ctx.strokeStyle = RENK.kolKenar; ctx.lineWidth = 0.75;
    ctx.beginPath(); ctx.moveTo(kolSol, kolUst + 0.4); ctx.lineTo(G + 20, kolUst + 0.4); ctx.stroke();
  }

  function saclar() {
    const sol = -40, sag = G + 40;
    // Alt sac: üst yüz
    const altUst = ctx.createLinearGradient(0, sy(1), 0, sy(0));
    altUst.addColorStop(0, RENK.sacAltArka); altUst.addColorStop(1, RENK.sacAltOn);
    ctx.fillStyle = altUst;
    dortgen([sol, sy(0)], [sag, sy(0)], [sx(sag, 1), sy(1)], [sx(sol, 1), sy(1)]); ctx.fill();
    dokuBas([sol, sy(0)], [sag, sy(0)], [sx(sag, 1), sy(1)], [sx(sol, 1), sy(1)], 0.9);
    // Alt sac: ön yüz
    const altOn = ctx.createLinearGradient(0, ON_Y, 0, ON_Y + ALT_KALIN);
    altOn.addColorStop(0, RENK.sacOnYuz[0]); altOn.addColorStop(1, RENK.sacOnYuz[1]);
    ctx.fillStyle = altOn;
    ctx.fillRect(sol, ON_Y, sag - sol, ALT_KALIN);
    // Bindirme gölgesi: üst sacın ön kenarının alt saca düşen gölgesi
    ctx.save();
    dortgen([sol, sy(0)], [sag, sy(0)], [sx(sag, UST_ON_Z), sy(UST_ON_Z)], [sx(sol, UST_ON_Z), sy(UST_ON_Z)]); ctx.clip();
    const gol = ctx.createLinearGradient(0, sy(UST_ON_Z), 0, sy(UST_ON_Z) + 9);
    gol.addColorStop(0, RENK.golge); gol.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gol;
    ctx.fillRect(sol, sy(UST_ON_Z), sag - sol + 60, 9);
    ctx.restore();
    // Üst sac: ön yüz (bindirme kenarı) ve üst yüz
    const y0 = sy(UST_ON_Z, UST_KALIN), y1 = sy(UST_ON_Z);
    const ustOn = ctx.createLinearGradient(0, y0, 0, y1);
    ustOn.addColorStop(0, RENK.sacOnYuz[0]); ustOn.addColorStop(1, RENK.sacOnYuz[1]);
    ctx.fillStyle = ustOn;
    dortgen([sx(sol, UST_ON_Z), y0], [sx(sag, UST_ON_Z), y0], [sx(sag, UST_ON_Z), y1], [sx(sol, UST_ON_Z), y1]); ctx.fill();
    const ustUst = ctx.createLinearGradient(0, sy(1.02, UST_KALIN), 0, y0);
    ustUst.addColorStop(0, RENK.sacUstArka); ustUst.addColorStop(1, RENK.sacUstOn);
    ctx.fillStyle = ustUst;
    const ust = [[sx(sol, UST_ON_Z), y0], [sx(sag, UST_ON_Z), y0], [sx(sag, 1.02), sy(1.02, UST_KALIN)], [sx(sol, 1.02), sy(1.02, UST_KALIN)]];
    dortgen(...ust); ctx.fill();
    dokuBas(...ust, 1);
    // Kenar parlamaları
    ctx.lineWidth = 0.8;
    ctx.strokeStyle = "rgba(255,255,255,0.75)";
    ctx.beginPath(); ctx.moveTo(sx(sol, UST_ON_Z), y0 + 0.4); ctx.lineTo(sx(sag, UST_ON_Z), y0 + 0.4); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.beginPath(); ctx.moveTo(sol, ON_Y + 0.4); ctx.lineTo(sag, ON_Y + 0.4); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.beginPath(); ctx.moveTo(sx(sol, 1.02), sy(1.02, UST_KALIN)); ctx.lineTo(sx(sag, 1.02), sy(1.02, UST_KALIN)); ctx.stroke();
  }
  function dokuBas(a, b, c, d, saydam) {
    ctx.save();
    dortgen(a, b, c, d); ctx.clip();
    ctx.globalAlpha = saydam;
    const ust = Math.min(a[1], b[1], c[1], d[1]);
    let x = ((sacX % DOKU_G) + DOKU_G) % DOKU_G - DOKU_G - 40;
    for (; x < G + 40; x += DOKU_G) ctx.drawImage(doku, x, ust, DOKU_G, DOKU_Y);
    ctx.restore();
  }

  function izleriCiz() {
    // Kalıcı kaynak izi: hafif çökük koyu merkez, altın ve mavi ısı halkası
    izler.forEach((iz) => {
      const x = iz.x + sacX;
      const g = ctx.createRadialGradient(x, YUZEY, 0, x, YUZEY, 11);
      g.addColorStop(0, "rgba(38,30,30,0.85)");
      g.addColorStop(0.35, "rgba(70,52,40,0.7)");
      g.addColorStop(0.55, "rgba(176,132,62,0.42)");
      g.addColorStop(0.78, "rgba(74,98,150,0.3)");
      g.addColorStop(1, "rgba(74,98,150,0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.ellipse(x, YUZEY, 11, 4.2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.28)"; ctx.lineWidth = 0.6;
      ctx.beginPath(); ctx.ellipse(x, YUZEY + 0.4, 5.2, 1.9, 0, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    });
  }

  function ustElektrot() {
    const k = uc;
    // Elektrot sac yüzeyine yaklaştıkça yüzeye düşen gölge
    const yakin = 1 - Math.min(1, Math.abs(UC_KAPALI - k) / 30);
    if (yakin > 0) {
      ctx.fillStyle = `rgba(0,0,0,${0.38 * yakin})`;
      ctx.beginPath(); ctx.ellipse(EKSEN + 7, YUZEY + 1, 20 - 6 * yakin, 5, 0, 0, Math.PI * 2); ctx.fill();
    }
    // Taşıyıcı kol ve pnömatik silindir (sabit)
    const kol = ctx.createLinearGradient(0, 2, 0, 22);
    kol.addColorStop(0, RENK.kolUst); kol.addColorStop(1, RENK.kolAlt);
    ctx.fillStyle = kol;
    ctx.fillRect(EKSEN + 26, 4, G, 18);
    ctx.strokeStyle = RENK.kolKenar; ctx.lineWidth = 0.75;
    ctx.beginPath(); ctx.moveTo(EKSEN + 26, 4.4); ctx.lineTo(G + 20, 4.4); ctx.stroke();
    silindir(EKSEN, -6, 32, 29, RENK.bakirKoyu);
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.fillRect(EKSEN - 29, 8, 58, 1.2); ctx.fillRect(EKSEN - 29, 22, 58, 1.2);
    ctx.fillStyle = silindirBoya(EKSEN - 33, EKSEN + 33, RENK.bakirKoyu);
    ctx.fillRect(EKSEN - 33, 30, 66, 6);
    // Hava bağlantısı
    ctx.fillStyle = silindirBoya(EKSEN - 38, EKSEN - 29, RENK.bakirParlak);
    ctx.fillRect(EKSEN - 38, 12, 9, 7);
    // Piston mili (parlak bakır)
    const tutucuUst = 64 + k;
    silindir(EKSEN, 36, tutucuUst, 6, RENK.bakirParlak);
    // Bakır tutucu ve su soğutma bileziği
    silindir(EKSEN, tutucuUst, 110 + k, 15, RENK.bakir, RENK.bakirUst);
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.fillRect(EKSEN - 15, 90 + k, 30, 1.2);
    // Kesik koni uç (elektrot kapağı)
    const ust = 110 + k, alt = 127 + k;
    ctx.fillStyle = silindirBoya(EKSEN - 15, EKSEN + 15, RENK.bakir);
    ctx.beginPath();
    ctx.moveTo(EKSEN - 15, ust);
    ctx.lineTo(EKSEN + 15, ust);
    ctx.lineTo(EKSEN + 7.5, alt - 2);
    ctx.quadraticCurveTo(EKSEN, alt + 1.5, EKSEN - 7.5, alt - 2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(0,0,0,0.3)";
    ctx.fillRect(EKSEN - 15, ust, 30, 1);
    // Ucun ısınması
    if (isi > 0.02 && k > UC_KAPALI - 6) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const g = ctx.createRadialGradient(EKSEN, alt, 0, EKSEN, alt, 14);
      g.addColorStop(0, isiRengi(isi * 0.85, 0.7 * isi));
      g.addColorStop(1, isiRengi(0, 0));
      ctx.fillStyle = g;
      ctx.fillRect(EKSEN - 16, alt - 16, 32, 20);
      ctx.restore();
    }
  }

  function kaynakIsigi() {
    if (!sonIz || sonIz.isi <= 0) return;
    const h = sonIz.isi;
    const x = sonIz.x + sacX, y = YUZEY + 2;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    // Ortam ışığı: sahne kaynakla aydınlanır
    const ortam = ctx.createRadialGradient(x, y, 0, x, y, 150);
    ortam.addColorStop(0, `rgba(255,128,40,${(akim ? 0.16 : 0.07) * h})`);
    ortam.addColorStop(1, "rgba(255,128,40,0)");
    ctx.fillStyle = ortam;
    ctx.fillRect(0, 0, G, Y);
    // Akkor çekirdek: beyaz → sarı → turuncu → kırmızı; soğudukça koyu kırmızıya döner ve söner
    const r = 6 + h * 16;
    const c = ctx.createRadialGradient(x, y, 0, x, y, r);
    c.addColorStop(0, isiRengi(h, Math.min(1, 0.5 + h)));
    c.addColorStop(0.3, isiRengi(h * 0.82, 0.85 * h + 0.1));
    c.addColorStop(0.6, isiRengi(h * 0.55, 0.6 * h));
    c.addColorStop(1, isiRengi(h * 0.2, 0));
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.ellipse(x, y, r, r * (akim ? 0.75 : 0.42), 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function kivilcimlar() {
    if (!parcaciklar.length) return;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";
    parcaciklar.forEach((p) => {
      const t = p.yas / p.omur;
      const iz = 0.02 + 0.012 * (1 - t);     // hız vektörüne göre uzayan iz (hareket bulanıklığı)
      ctx.strokeStyle = isiRengi(1 - t * 0.85, 1 - t * t);
      ctx.lineWidth = 0.5 + 1.3 * (1 - t);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - p.vx * iz, p.y - p.vy * iz);
      ctx.stroke();
    });
    ctx.restore();
  }

  function ciz() {
    ctx.setTransform(olcek, 0, 0, olcek, 0, 0);
    zeminCiz();
    ctx.save();
    ctx.translate(sarsX, sarsY);
    altElektrot();
    saclar();
    izleriCiz();
    ustElektrot();
    kaynakIsigi();
    kivilcimlar();
    ctx.restore();
  }

  /* ---------- Boyut: tuval CSS genişliği × piksel yoğunluğu ---------- */
  function boyutla() {
    const w = tuval.clientWidth;
    if (!w) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    tuval.width = Math.round(w * dpr);
    tuval.height = Math.round(w * (Y / G) * dpr);
    olcek = tuval.width / G;
    ciz();
  }

  /* ---------- Döngü, durdurma, ekran dışı ---------- */
  let oynuyor = false, kare = 0, son = 0, durdu = false, ekranda = true;
  function dongu(an) {
    // rAF zaman damgası performance.now()'dan önce olabilir: eksi adım sacı kaynaksız ilerletirdi
    const dt = Math.max(0, Math.min((an - son) / 1000, 0.05));
    son = an;
    guncelle(dt);
    ciz();
    if (oynuyor) kare = requestAnimationFrame(dongu);
  }
  function oynat() {
    if (oynuyor || durdu || !ekranda || azalt.matches) return;
    oynuyor = true;
    son = performance.now();
    kare = requestAnimationFrame(dongu);
  }
  function bekle() {
    oynuyor = false;
    cancelAnimationFrame(kare);
  }
  function duraganKare() {
    // Hareketi azalt: elektrotlar açık, sacın üzerinde soğumuş kaynak izleri
    bekle();
    zaman = ZAMAN.kaySon + 1; uc = UC_ACIK; isi = 0; sarsX = sarsY = 0; parcaciklar = [];
    if (sonIz) sonIz.isi = 0;
    ciz();
  }

  dugme.addEventListener("click", () => {
    durdu = !durdu;
    dugme.setAttribute("aria-pressed", String(durdu));
    if (durdu) bekle(); else oynat();
  });
  const ayar = () => {
    dugme.hidden = azalt.matches;
    if (azalt.matches) duraganKare(); else oynat();
  };
  azalt.addEventListener("change", ayar);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([g]) => {
      ekranda = g.isIntersecting;
      if (ekranda) oynat(); else bekle();
    }).observe(sahne);
  }
  if ("ResizeObserver" in window) new ResizeObserver(boyutla).observe(tuval);
  boyutla();
  ayar();
}

(() => {
  const sahne = document.querySelector(".punta-sahne");
  if (!sahne) return;
  if (!("IntersectionObserver" in window)) { puntaSahnesiniKur(); return; }
  const io = new IntersectionObserver((girisler) => {
    if (!girisler.some((g) => g.isIntersecting)) return;
    io.disconnect();
    puntaSahnesiniKur();
  }, { rootMargin: "400px 0px" });
  io.observe(sahne);
})();
