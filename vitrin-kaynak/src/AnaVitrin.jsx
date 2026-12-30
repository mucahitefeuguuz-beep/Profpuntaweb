import { LazyMotion, domAnimation } from "framer-motion";
import { Hero } from "./Hero.jsx";
import { Dizi } from "./Dizi.jsx";
import { Satirlar } from "./Satirlar.jsx";

export function AnaVitrin({ medya, modeller }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <Hero medya={medya} />
      {/* Perde: kaydırdıkça yerinde duran hero'nun üstüne biner. Hero'nun hemen ardından gelmeli (css: :has(+ .vitrin-perde)) */}
      {modeller.length > 0 && (
        <div className="vitrin-perde">
          <Dizi modeller={modeller} />
          <Satirlar modeller={modeller} />
        </div>
      )}
    </LazyMotion>
  );
}
