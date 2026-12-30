import { renderToString } from "react-dom/server";
import { AnaVitrin } from "./AnaVitrin.jsx";
import { imza, modelleriHazirla } from "./veri.js";

export function hazirla({ HERO_MEDYA, URUNLER, URUN_KATEGORILERI, URUN_OZELLIKLERI }) {
  const veri = { medya: HERO_MEDYA, modeller: modelleriHazirla(URUNLER, URUN_KATEGORILERI, URUN_OZELLIKLERI) };
  return { html: renderToString(<AnaVitrin {...veri} />), imza: imza(veri), adet: veri.modeller.length };
}
