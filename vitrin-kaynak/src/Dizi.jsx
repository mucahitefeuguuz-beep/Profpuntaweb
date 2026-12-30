import { useRef } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import { HAREKETLI, useMedya } from "./kancalar.js";

// Kaydırmanın ne kadarında hangi makinenin geldiği. İlk makine baştan yerindedir, sonuncusu %80'de oturur;
// kalan pay, beş makinenin birlikte göründüğü ana bırakılır.
const SON = 0.8;
const varis = (sira, adet) => (adet > 1 ? (sira / (adet - 1)) * SON : 0);

function Makine({ model, sira, adet, ilerleme, hareketli }) {
  const bitis = varis(sira, adet);
  const aralik = sira === 0 ? [0, 0.001] : [bitis - 0.12, bitis];
  const opaklik = useTransform(ilerleme, aralik, sira === 0 ? [1, 1] : [0, 1]);
  const y = useTransform(ilerleme, aralik, sira === 0 ? [0, 0] : [40, 0]);
  return (
    <m.li style={{ opacity: hareketli ? opaklik : 1, y: hareketli ? y : 0 }}>
      <a href={model.adres} tabIndex={-1}>
        <img src={model.gorsel} width="600" height="1000" alt="" loading="lazy" decoding="async" />
        <span className="dizi-etiket">
          <span className="dizi-ad">{model.ad.orta}</span>
          {model.guc && <span className="dizi-guc">{model.guc}</span>}
        </span>
      </a>
    </m.li>
  );
}

export function Dizi({ modeller }) {
  const alan = useRef(null);
  const hareketli = useMedya(HAREKETLI);
  const { scrollYProgress } = useScroll({ target: alan, offset: ["start start", "end end"] });
  const adet = modeller.length;
  // Bordo çizgi gelen her makinenin sütun sonuna kadar uzar
  const dikis = useTransform(scrollYProgress, [0, SON], [1 / Math.max(adet, 1), 1]);

  return (
    <section className="dizi" ref={alan} style={{ "--adet": adet }} aria-labelledby="modeller-baslik">
      <div className="dizi-sabit">
        <div className="kap dizi-ust">
          <h2 id="modeller-baslik">Ayaklı punta kaynak makineleri</h2>
          <p>Makine sabit durur, operatör parçayı elektrotların arasına getirir.</p>
        </div>
        {/* Aynı modeller hemen altta gerçek liste olarak var; bu sahne ekran okuyucuda ve klavyede tekrar edilmez */}
        <div className="dizi-salon" aria-hidden="true">
          <div className="kap">
            <div className="dizi-sira">
              <ul className="dizi-makineler">
                {modeller.map((model, i) => (
                  <Makine key={model.id} model={model} sira={i} adet={adet} ilerleme={scrollYProgress} hareketli={hareketli} />
                ))}
              </ul>
              <m.span className="dizi-dikis" style={{ scaleX: hareketli ? dikis : 1 }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
