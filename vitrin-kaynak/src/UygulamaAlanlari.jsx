import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CardStack } from "../../components/CardStack.tsx";

// model: js/urunler.js içindeki id; güç ve kol boyu oradan gelir. foto: 16:10, kırpılmadan gösterilir, üstüne basınca büyür.
const ALANLAR = [
  {
    id: "otomotiv", title: "Otomotiv yan sanayi", description: "Braket, takviye sacı ve gövde parçaları",
    not: "Parçalar üst üste bindirilir. Elektrot baskısını hava pistonu kontrollü olarak verir.",
    model: "model-2", baglanti: "Dik Tip Punta modelini inceleyin",
    foto: { yol: "assets/media/alan-otomotiv.webp", alt: "Temsili görsel: preslenmiş siyah sac takviye parçası, kenarı boyunca punta kaynağı izleri" },
  },
  {
    id: "beyaz-esya", title: "Beyaz eşya", description: "Gövde sacları, arka kapak ve iç taşıyıcılar",
    not: "Geniş saclarda elektrotun kenardan ne kadar içeri ulaşacağını kol boyu belirler.",
    model: "model-1", baglanti: "60 kVA Dik Punta modelini inceleyin",
    foto: { yol: "assets/media/alan-beyaz-esya.webp", alt: "Temsili görsel: boyanmamış çamaşır makinesi sac gövdesi, yan kenarı boyunca punta kaynağı izleri" },
  },
  {
    id: "metal-mobilya", title: "Metal mobilya", description: "Dolap, raf, çekmece ve masa ayakları",
    not: "İnce ve orta kalınlıkta sac için. Baskıyı ayak pedalı verir, basınçlı hava gerekmez.",
    model: "model-5", baglanti: "Pedallı Punta modelini inceleyin",
    foto: { yol: "assets/media/alan-metal-mobilya.webp", alt: "Temsili görsel: koyu gri metal dolaplar, açık kapının kasasında punta kaynağı izleri" },
  },
  {
    id: "tel-hasir", title: "Tel ve hasır", description: "Tel ızgara, sepet, raf ve çit panelleri",
    not: "Kesişen teller, yan yana duran beş elektrot kafasıyla kaynatılır.",
    model: "model-4", baglanti: "Özel Izgara modelini inceleyin",
    foto: { yol: "assets/media/alan-tel-hasir.webp", alt: "Temsili görsel: kesişim noktaları kaynaklı tel ızgara sepet" },
  },
  {
    id: "celik", title: "Çelik konstrüksiyon", description: "Hafif kafes, sac profil ve bağlantı parçaları",
    not: "Çubuk, boru ve profil uç uca birleşir. Parçayı iki dikey silindir sabitler, yatay silindir bastırır.",
    model: "model-3", baglanti: "Çift Pistonlu Alın Punta modelini inceleyin",
    foto: { yol: "assets/media/alan-celik.webp", alt: "Temsili görsel: iki düz profil arasında zikzak çubuklardan oluşan çelik kafes kiriş, birleşimleri kaynaklı" },
  },
];

// Fotoğrafı büyük gösteren pencere. Durumu kartlardan ayrıdır: açılıp kapanınca kartlarda hiçbir şey değişmez.
// Odağı içeride tutmak, Esc ile kapanmak ve odağı düğmeye geri vermek <dialog> öğesinin kendi işidir.
function BuyukGorsel({ alan, kapat }) {
  const pencere = useRef(null);
  useEffect(() => {
    // Arkadaki sayfa kilitlenince kaydırma çubuğu kalkar; yeri kadar boşluk bırakılır, sayfa yana oynamaz
    const kok = document.documentElement;
    kok.style.setProperty("--cubuk", `${window.innerWidth - kok.clientWidth}px`);
    pencere.current.showModal();
  }, []);
  const bitir = () => pencere.current.close();
  return createPortal(
    <dialog ref={pencere} className="alan-buyuk" aria-label={`${alan.title} görseli`} onClose={kapat} onClick={(e) => { if (e.target === e.currentTarget) bitir(); }}>
      <figure>
        <img src={alan.foto.yol} width="1600" height="1000" alt={alan.foto.alt} />
        <figcaption><strong>{alan.title}</strong> <span>Temsili görsel</span></figcaption>
      </figure>
      <button type="button" onClick={bitir} aria-label="Kapat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5L19 19M19 5L5 19" /></svg></button>
    </dialog>,
    document.body,
  );
}

export function UygulamaAlanlari({ degerler }) {
  const [buyuk, setBuyuk] = useState(null);
  return (
    <>
      <CardStack
        items={ALANLAR}
        label="Uygulama alanları"
        collapseQuery="(max-width: 699.98px)" // css/ana-sayfa.css 7b ile aynı olmalı
        renderCard={(alan, { open, collapsible, select }) => (
          <article className="alan-kart">
            {/* Kapalı kartta (telefon) fotoğraf küçüktür ve düğme değildir: dokunuş kartı açar */}
            <button type="button" className="alan-foto" disabled={!open} onClick={() => setBuyuk(alan)}>
              <img src={alan.foto.yol} width="1600" height="1000" alt={alan.foto.alt} loading="lazy" decoding="async" />
              <span className="gizli">Büyüt</span>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4H20V10M20 4L13 11M10 20H4V14M4 20L11 13" /></svg>
            </button>
            <div className="alan-metin">
              <h3>{collapsible ? <button type="button" className="yigin-ac" aria-expanded={open} aria-disabled={open || undefined} onClick={select}>{alan.title}</button> : alan.title}</h3>
              <p>{alan.description}</p>
              <div className="alan-ek">
                <p>{alan.not}</p>
                {degerler[alan.model] && <p className="alan-deger">{degerler[alan.model]}</p>}
                <a href={`urun-detay.html?id=${alan.model}`}>{alan.baglanti}</a>
              </div>
            </div>
          </article>
        )}
      />
      {buyuk && <BuyukGorsel alan={buyuk} kapat={() => setBuyuk(null)} />}
    </>
  );
}
