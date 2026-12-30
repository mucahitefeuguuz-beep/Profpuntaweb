import { useEffect, useRef, useState } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import { ResponsiveHeroBanner } from "../../components/ResponsiveHeroBanner.tsx";
import { AZALT, PERDE, useMedya } from "./kancalar.js";

// Video yalnızca js/hero-medya.js'te yol yazılıysa, sayfa yüklendikten sonra, hareket azaltma ve
// veri tasarrufu kapalıyken iner. Oynamaya başlayana kadar ve hata olursa alttaki fotoğraf görünür.
function HeroVideo({ medya, olcek }) {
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
      <m.video
        key={kaynak} ref={video} className="hero-video" src={kaynak} style={{ scale: olcek }}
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

const MENU = [
  { label: "Ana Sayfa", href: "index.html", isActive: true },
  { label: "Ürünler", href: "urunler.html" },
  { label: "Hakkımızda", href: "hakkimizda.html" },
  { label: "İletişim", href: "iletisim.html" },
];

export function Hero({ medya }) {
  const alan = useRef(null);
  const perdeli = useMedya(PERDE);
  // Hero, sahnenin iki katı uzunluktadır (css: .hero::after): ilk yarı bitince perde sahneyi tam kapatmıştır.
  // Ara değer işlevle hesaplanır. Doğrudan [0, 0.5] verilirse framer opaklığı tarayıcının ViewTimeline'ına bırakır,
  // o da html'deki scroll-padding-top'u ekler: karartma 96 px erken başlar.
  const { scrollYProgress } = useScroll({ target: alan, offset: ["start start", "end start"] });
  const ortulen = useTransform(scrollYProgress, (v) => Math.min(v * 2, 1));
  const buyume = useTransform(ortulen, [0, 1], [1, 1.06]);
  // Üstteki koyu geçişin (.hero-perde) ortalaması 0.55'tir; 0.37'lik siyah katman onu 0.72'ye çıkarır
  const koyuluk = useTransform(ortulen, [0, 1], [0, 0.37]);
  const olcek = perdeli ? buyume : 1;

  // Sahne yerinde durduğu için tarayıcı onu "görünür" sayar ve klavyeyle geri dönünce kaydırmaz:
  // odak perdenin altında kalıyorsa sayfa başa alınır. Fare tıklaması focus-visible değildir, etkilenmez.
  useEffect(() => {
    const sahne = alan.current.querySelector(".hero-sahne");
    const perde = alan.current.nextElementSibling;
    if (!perdeli || !perde) return undefined;
    const goster = ({ target }) => {
      if (target.matches(":focus-visible") && perde.getBoundingClientRect().top < target.getBoundingClientRect().bottom) {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    };
    sahne.addEventListener("focusin", goster);
    return () => sahne.removeEventListener("focusin", goster);
  }, [perdeli]);

  // Hazır HTML yerine baştan çizilirse (js/urunler.js derlemeden değiştiyse) telefon js/main.js'ten yeniden yazılır
  useEffect(() => { window.iletisimYerlestir?.(); }, []);

  return (
    <ResponsiveHeroBanner
      ref={alan}
      logoUrl="img/logo.webp"
      logoWidth={630}
      logoHeight={128}
      logoLabel="PROFCU"
      navLinks={MENU}
      ctaButtonText="Teklif Al"
      ctaButtonHref="iletisim.html#randevu"
      mobileMenuExtra={
        <div className="header-kisa">
          <a href="iletisim.html">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C12 21 19 14.5 19 9.5A7 7 0 0 0 5 9.5C5 14.5 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.4" /></svg>
            İkitelli OSB, İstanbul
          </a>
          <a href="tel:+905355205163" data-iletisim="telefon" data-yaz="" suppressHydrationWarning>0535 520 51 63</a>
        </div>
      }
      contentId="icerik"
      background={
        <>
          <m.div className="hero-medya" style={{ scale: olcek }}>
            <picture>
              <source media="(min-width: 900px)" srcSet={medya.gorsel} />
              <img src={medya.gorselMobil} width="1152" height="1536" alt={medya.alt} fetchPriority="high" />
            </picture>
          </m.div>
          <HeroVideo medya={medya} olcek={olcek} />
          <m.div className="hero-karartma" style={{ opacity: perdeli ? koyuluk : 0 }} aria-hidden="true" />
        </>
      }
      title="Hassasiyetle kurulan"
      titleLine2="punta sistemleri"
      description="Parçaya özel fikstür, bakır-pirinç iletkenlik ve punta mühendisliği."
      primaryButtonText="Ücretsiz Teklif Al"
      primaryButtonHref="iletisim.html#randevu"
      secondaryButtonText="Ürünleri İncele"
      secondaryButtonHref="urunler.html"
    />
  );
}
