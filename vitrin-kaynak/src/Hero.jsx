import { useEffect, useRef, useState } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import { AZALT, HAREKETLI, useMedya } from "./kancalar.js";

// Video yalnızca js/hero-medya.js'te yol yazılıysa, sayfa yüklendikten sonra, hareket azaltma ve
// veri tasarrufu kapalıyken iner. Oynamaya başlayana kadar ve hata olursa alttaki fotoğraf görünür.
function HeroVideo({ medya }) {
  const azalt = useMedya(AZALT);
  const genis = useMedya("(min-width: 900px)");
  const [hazir, setHazir] = useState(false);
  const [oynuyor, setOynuyor] = useState(false);
  const [bozuk, setBozuk] = useState(false);
  const video = useRef(null);
  const kaynak = (!genis && medya.videoMobil) || medya.video;

  useEffect(() => {
    if (navigator.connection?.saveData) return undefined;
    const basla = () => setHazir(true);
    if (document.readyState === "complete") { basla(); return undefined; }
    window.addEventListener("load", basla, { once: true });
    return () => window.removeEventListener("load", basla);
  }, []);

  if (!kaynak || !hazir || azalt || bozuk) return null;

  const degistir = () => {
    if (video.current.paused) video.current.play().catch(() => {});
    else video.current.pause();
  };
  return (
    <>
      <video
        key={kaynak} ref={video} className="hero-video" src={kaynak}
        autoPlay muted loop playsInline aria-hidden="true" tabIndex={-1}
        onPlaying={(e) => { e.currentTarget.dataset.basladi = ""; setOynuyor(true); }}
        onPause={() => setOynuyor(false)} onError={() => setBozuk(true)}
      />
      <button type="button" className="hero-dur" onClick={degistir} aria-label={oynuyor ? "Videoyu duraklat" : "Videoyu oynat"}>
        <svg viewBox="0 0 24 24" aria-hidden="true">{oynuyor ? <path d="M8 5V19M16 5V19" /> : <path d="M8 5L19 12L8 19Z" />}</svg>
      </button>
    </>
  );
}

export function Hero({ medya }) {
  const alan = useRef(null);
  const hareketli = useMedya(HAREKETLI);
  const { scrollYProgress } = useScroll({ target: alan, offset: ["start start", "end end"] });
  // Sahne küçülür, fotoğraf aynı anda hafifçe büyür: kamera geri çekilirken galeri duvarı görünür
  const cerceve = useTransform(scrollYProgress, [0, 1], [1, 0.86]);
  const foto = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <section className="hero koyu" ref={alan}>
      <m.div className="hero-sahne" style={{ scale: hareketli ? cerceve : 1 }}>
        <m.div className="hero-medya" style={{ scale: hareketli ? foto : 1 }}>
          <picture>
            <source media="(min-width: 900px)" srcSet={medya.gorsel} />
            <img src={medya.gorselMobil} width="1152" height="1536" alt={medya.alt} fetchPriority="high" />
          </picture>
        </m.div>
        <HeroVideo medya={medya} />
        <div className="kap hero-metin">
          <h1><span>Parçanıza göre üretilen</span> <span>punta kaynak makineleri</span></h1>
          <p>Kol boyu, elektrot ve bağlama düzenini kaynatacağınız parçaya göre belirliyoruz.</p>
          <div className="btn-grup">
            <a className="btn btn-ana" href="iletisim.html#randevu">Ücretsiz Teklif Al</a>
            <a className="btn btn-cizgi" href="urunler.html">Ürünleri İncele</a>
          </div>
        </div>
      </m.div>
    </section>
  );
}
