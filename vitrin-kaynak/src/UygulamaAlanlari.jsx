import { CardStack } from "../../components/CardStack.tsx";

// Çizimlerdeki bordo noktalar punta kaynağının yeridir. model: js/urunler.js içindeki id; güç ve kol boyu oradan gelir.
// foto (isteğe bağlı): kart öne gelince çizimin yerini alır. 16:10, konu ortada ve üstte, alt kısmı koyu ve boş olmalı.
const Noktalar = ({ yerler }) => (
  <g className="punta">{yerler.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4.5" style={{ "--i": i }} />)}</g>
);
const hasir = [33, 61, 89, 117].flatMap((y) => [40, 70, 100, 130, 160].map((x) => [x, y]));

const ALANLAR = [
  {
    id: "otomotiv", title: "Otomotiv yan sanayi", description: "Braket, takviye sacı ve gövde parçaları",
    not: "Parçalar üst üste bindirilir. Elektrot baskısını hava pistonu kontrollü olarak verir.",
    model: "model-2", baglanti: "Dik Tip Punta modelini inceleyin",
    foto: { yol: "assets/media/alan-otomotiv.webp", alt: "Temsili görsel: preslenmiş siyah sac takviye parçası, kenarı boyunca punta kaynağı izleri" },
    cizim: (
      <>
        <g fill="#fff">
          <path d="M14 122H50L78 94H42Z" /><path d="M50 122L62 74L90 46L78 94Z" />
          <path d="M122 122H158L186 94H150Z" /><path d="M110 74L122 122L150 94L138 46Z" />
          <path d="M62 74H110L138 46H90Z" />
        </g>
        <Noktalar yerler={[[34, 115], [46, 101], [146, 115], [162, 101]]} />
      </>
    ),
  },
  {
    id: "beyaz-esya", title: "Beyaz eşya", description: "Gövde sacları, arka kapak ve iç taşıyıcılar",
    not: "Geniş saclarda elektrotun kenardan ne kadar içeri ulaşacağını kol boyu belirler.",
    model: "model-1", baglanti: "60 kVA Dik Punta modelini inceleyin",
    foto: { yol: "assets/media/alan-beyaz-esya.webp", alt: "Temsili görsel: boyanmamış çamaşır makinesi sac gövdesi, yan kenarı boyunca punta kaynağı izleri" },
    cizim: (
      <>
        <path d="M44 38L72 18H156V118L128 138H44Z" />
        <path d="M44 38H128V138M128 38L156 18M44 58H128" />
        <circle cx="86" cy="98" r="25" /><circle cx="86" cy="98" r="17" />
        <Noktalar yerler={[[142, 46], [142, 70], [142, 94], [142, 116]]} />
      </>
    ),
  },
  {
    id: "metal-mobilya", title: "Metal mobilya", description: "Dolap, raf, çekmece ve masa ayakları",
    not: "İnce ve orta kalınlıkta sac için. Baskıyı ayak pedalı verir, basınçlı hava gerekmez.",
    model: "model-5", baglanti: "Pedallı Punta modelini inceleyin",
    foto: { yol: "assets/media/alan-metal-mobilya.webp", alt: "Temsili görsel: koyu gri metal dolaplar, açık kapının kasasında punta kaynağı izleri" },
    cizim: (
      <>
        <path d="M46 14H154V130H46Z" />
        <path d="M54 26H98V118H54ZM102 26H146V118H102ZM92 66V80M108 66V80M64 38H88M64 45H88M112 38H136M112 45H136M54 130V140M146 130V140" />
        <Noktalar yerler={[[56, 20], [100, 20], [144, 20], [56, 124], [100, 124], [144, 124]]} />
      </>
    ),
  },
  {
    id: "tel-hasir", title: "Tel ve hasır", description: "Tel ızgara, sepet, raf ve çit panelleri",
    not: "Kesişen teller, yan yana duran beş elektrot kafasıyla kaynatılır.",
    model: "model-4", baglanti: "Özel Izgara modelini inceleyin",
    foto: { yol: "assets/media/alan-tel-hasir.webp", alt: "Temsili görsel: kesişim noktaları kaynaklı tel ızgara sepet" },
    cizim: (
      <>
        <path d="M20 33H180M20 61H180M20 89H180M20 117H180M40 15V135M70 15V135M100 15V135M130 15V135M160 15V135" />
        <Noktalar yerler={hasir} />
      </>
    ),
  },
  {
    id: "celik", title: "Çelik konstrüksiyon", description: "Hafif kafes, sac profil ve bağlantı parçaları",
    not: "Çubuk, boru ve profil uç uca birleşir. Parçayı iki dikey silindir sabitler, yatay silindir bastırır.",
    model: "model-3", baglanti: "Çift Pistonlu Alın Punta modelini inceleyin",
    foto: { yol: "assets/media/alan-celik.webp", alt: "Temsili görsel: iki düz profil arasında zikzak çubuklardan oluşan çelik kafes kiriş, birleşimleri kaynaklı" },
    cizim: (
      <>
        <path d="M10 36H190V46H10ZM10 108H190V118H10Z" />
        <path d="M25 108L55 46L85 108L115 46L145 108L175 46" />
        <Noktalar yerler={[[25, 108], [55, 46], [85, 108], [115, 46], [145, 108], [175, 46]]} />
      </>
    ),
  },
];

export function UygulamaAlanlari({ degerler }) {
  return (
    <CardStack
      items={ALANLAR}
      label="Uygulama alanları kartları"
      maxVisible={5}
      cardWidth="var(--alan-en)"
      cardHeight="var(--alan-boy)"
      overlap={0.5}
      spreadDeg={20}
      depthPx={70}
      activeScale={1} // büyütülen kartın yazısı bulanıklaşır; öndeki kart rengiyle ve yüksekliğiyle ayrılır
      renderCard={(alan) => (
        <article className="alan-kart" data-foto={alan.foto ? "" : undefined}>
          {alan.foto && (
            <div className="alan-foto">
              <img src={alan.foto.yol} width="1600" height="1000" alt={alan.foto.alt} draggable={false} loading="lazy" decoding="async" />
              <span aria-hidden="true">Temsili görsel</span>
            </div>
          )}
          <svg viewBox="0 0 200 150" aria-hidden="true">{alan.cizim}</svg>
          <h3>{alan.title}</h3>
          <p>{alan.description}</p>
          <div className="alan-ek">
            <p>{alan.not}</p>
            {degerler[alan.model] && <p className="alan-deger">{degerler[alan.model]}</p>}
            <a href={`urun-detay.html?id=${alan.model}`} draggable={false}>{alan.baglanti}</a>
          </div>
        </article>
      )}
    />
  );
}
