import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { AZALT, FARELI, useMedya } from "./kancalar.js";

// Siyah önizleme penceresi. Makine siyahın üstünde değil, içerideki açık gri panelde durur:
// koyu gövde kaybolmaz, fotoğrafın beyaz zemini de panelle kaynaşır (css: multiply).
function Onizleme({ modeller, aktif, azalt }) {
  const model = modeller[aktif];
  const yuzde = (n) => `${(n / modeller.length) * 100}%`;
  const satirdan = `inset(${yuzde(aktif)} 0% ${yuzde(modeller.length - aktif - 1)} 60%)`; // üstüne gelinen satırdan açılır
  return (
    <m.div
      className="onizleme" aria-hidden="true"
      initial={azalt ? false : { clipPath: satirdan }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: azalt ? 0 : 0.24, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <div className="onizleme-panel">
        {modeller.map((x, i) => (
          <img key={x.id} src={x.gorsel} width="600" height="1000" alt="" data-aktif={i === aktif || undefined} />
        ))}
      </div>
      <p className="onizleme-ad">{model.model}</p>
      <dl>
        {model.ek.map((o) => <div key={o.ad}><dt>{o.ad}</dt><dd>{o.deger}</dd></div>)}
      </dl>
    </m.div>
  );
}

export function Satirlar({ modeller }) {
  const [aktif, setAktif] = useState(null);
  const fareli = useMedya(FARELI);
  const azalt = useMedya(AZALT);
  const acik = fareli && aktif !== null;

  useEffect(() => {
    if (!acik) return undefined;
    const kapat = (e) => { if (e.key === "Escape") setAktif(null); };
    document.addEventListener("keydown", kapat);
    return () => document.removeEventListener("keydown", kapat);
  }, [acik]);

  // Dokunmatikte hiçbir olay bağlanmaz: ilk dokunuş doğrudan bağlantıyı açar
  const olaylar = (i) => (fareli ? {
    onPointerEnter: (e) => { if (e.pointerType === "mouse") setAktif(i); },
    onFocus: (e) => { if (e.currentTarget.matches(":focus-visible")) setAktif(i); },
    onBlur: () => setAktif(null),
  } : {});

  return (
    <section className="modeller" aria-label="Model listesi">
      <div className="kap">
        <div className="satir-alan" onPointerLeave={fareli ? () => setAktif(null) : undefined}>
          <ul className="satirlar">
            {modeller.map((model, i) => (
              <li key={model.id}>
                <a className="satir" href={model.adres} data-aktif={(acik && aktif === i) || undefined} {...olaylar(i)}>
                  <span className="satir-ad">
                    <span className="gizli">{model.ad.on}</span>{model.ad.orta}<span className="gizli">{model.ad.son}</span>
                  </span>
                  <span className="satir-degerler"><span>{model.guc}</span> <span>{model.calisma}</span></span>
                  <span className="satir-gorsel">
                    <img src={model.gorsel} width="600" height="1000" alt="" loading="lazy" decoding="async" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="onizleme-ray">
            <AnimatePresence>
              {acik && <Onizleme key="onizleme" modeller={modeller} aktif={aktif} azalt={azalt} />}
            </AnimatePresence>
          </div>
        </div>
        <p className="modeller-tumu"><a href="urunler.html">Tüm teknik değerleri ürünler sayfasında inceleyin</a></p>
      </div>
    </section>
  );
}
