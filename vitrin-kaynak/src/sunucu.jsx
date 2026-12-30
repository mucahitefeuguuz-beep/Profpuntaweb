import { renderToString } from "react-dom/server";
import { AnaVitrin } from "./AnaVitrin.jsx";
import { UygulamaAlanlari } from "./UygulamaAlanlari.jsx";
import { alanDegerleri, imza, modelleriHazirla } from "./veri.js";

export function hazirla({ HERO_MEDYA, URUNLER, URUN_KATEGORILERI, URUN_OZELLIKLERI }) {
  const veri = { medya: HERO_MEDYA, modeller: modelleriHazirla(URUNLER, URUN_KATEGORILERI, URUN_OZELLIKLERI) };
  const degerler = alanDegerleri(URUNLER);
  return {
    html: renderToString(<AnaVitrin {...veri} />), imza: imza(veri), adet: veri.modeller.length,
    alan: { html: renderToString(<UygulamaAlanlari degerler={degerler} />), imza: imza(degerler) },
  };
}
