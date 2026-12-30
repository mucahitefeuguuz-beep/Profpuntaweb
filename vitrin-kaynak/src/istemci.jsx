/* global HERO_MEDYA, URUNLER, URUN_KATEGORILERI, URUN_OZELLIKLERI */
import { createRoot, hydrateRoot } from "react-dom/client";
import { AnaVitrin } from "./AnaVitrin.jsx";
import { UygulamaAlanlari } from "./UygulamaAlanlari.jsx";
import { alanDegerleri, imza, modelleriHazirla } from "./veri.js";

function bagla(kimlik, veri, uygulama) {
  const kok = document.getElementById(kimlik);
  if (!kok) return;
  // js/urunler.js derlemeden sonra değiştiyse hazır HTML eskidir: güncel veriyle baştan çizilir
  if (kok.dataset.imza === imza(veri)) hydrateRoot(kok, uygulama);
  else createRoot(kok).render(uygulama);
}

// Veri dosyalarından biri yüklenemezse index.html içindeki hazır HTML olduğu gibi kalır
if (typeof URUNLER !== "undefined") {
  if (typeof HERO_MEDYA !== "undefined") {
    const veri = { medya: HERO_MEDYA, modeller: modelleriHazirla(URUNLER, URUN_KATEGORILERI, URUN_OZELLIKLERI) };
    bagla("ana-vitrin", veri, <AnaVitrin {...veri} />);
  }
  // Uygulama alanları kartları ekranın çok altındadır: bölüme yaklaşınca bağlanır, sayfanın açılışını yavaşlatmaz.
  // Bölümün kendisi izlenir; içi content-visibility yüzünden ekran dışındayken görünmez sayılır.
  const bolum = document.getElementById("uygulama-alanlari");
  if (bolum) {
    new IntersectionObserver((girdiler, gozcu) => {
      if (!girdiler.some((g) => g.isIntersecting)) return;
      gozcu.disconnect();
      const degerler = alanDegerleri(URUNLER);
      bagla("alan-destesi", degerler, <UygulamaAlanlari degerler={degerler} />);
    }, { rootMargin: "800px 0px" }).observe(bolum);
  }
}
