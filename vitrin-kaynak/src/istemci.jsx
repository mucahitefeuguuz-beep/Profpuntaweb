/* global HERO_MEDYA, URUNLER, URUN_KATEGORILERI, URUN_OZELLIKLERI */
import { createRoot, hydrateRoot } from "react-dom/client";
import { AnaVitrin } from "./AnaVitrin.jsx";
import { imza, modelleriHazirla } from "./veri.js";

const kok = document.getElementById("ana-vitrin");
// Veri dosyalarından biri yüklenemezse index.html içindeki hazır HTML olduğu gibi kalır
if (kok && typeof HERO_MEDYA !== "undefined" && typeof URUNLER !== "undefined") {
  const veri = { medya: HERO_MEDYA, modeller: modelleriHazirla(URUNLER, URUN_KATEGORILERI, URUN_OZELLIKLERI) };
  const uygulama = <AnaVitrin {...veri} />;
  // js/urunler.js derlemeden sonra değiştiyse hazır HTML eskidir: güncel veriyle baştan çizilir
  if (kok.dataset.imza === imza(veri)) hydrateRoot(kok, uygulama);
  else createRoot(kok).render(uygulama);
}
