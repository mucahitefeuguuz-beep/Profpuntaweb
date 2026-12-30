import { LazyMotion, domAnimation } from "framer-motion";
import { Hero } from "./Hero.jsx";
import { Dizi } from "./Dizi.jsx";
import { Satirlar } from "./Satirlar.jsx";

export function AnaVitrin({ medya, modeller }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <Hero medya={medya} />
      {modeller.length > 0 && <Dizi modeller={modeller} />}
      {modeller.length > 0 && <Satirlar modeller={modeller} />}
    </LazyMotion>
  );
}
