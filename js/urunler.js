/* ==========================================================
   ÜRÜN LİSTESİ - Ürünler sayfası, ürün detay sayfası ve ana sayfadaki
   "Öne çıkan ürünler" bu dosyadan oluşur.

   Yeni ürün eklemek için URUNLER listesindeki bir bloğu kopyalayıp
   altına yapıştırın ve değerleri değiştirin. Her blok { ile başlar, }, ile biter.

   id          : Adresteki ad: urun-detay.html?id=model-1. Küçük harf, Türkçe karakter
                 ve boşluk olmadan yazın. Her üründe farklı olmalı; yayına çıktıktan
                 sonra değiştirmeyin, eski bağlantılar çalışmaz.
   model       : Ürünün görünen adı. "Teklif İste" butonu bu adı forma taşır.
   kategori    : URUN_KATEGORILERI listesindeki kodlardan biri (şimdilik yalnızca "ayakli").
   onecikan    : true yazılan ilk 3 ürün ana sayfada gösterilir.
   aciklama    : Detay sayfasında model adının altındaki kısa metin.
   gorseller   : İlki kartta ve galeride büyük görünür, diğerleri önizleme olur.
                 { yol: "img/dosya.webp", alt: "Görseli anlatan cümle" }
                 Liste boşsa kategorinin çizimi kullanılır.
   ozellikler  : Değeri birimiyle yazın: "50 kVA", "600 mm". Hangi özelliğin kartta,
                 hangisinin yalnızca detay tablosunda görüneceği URUN_OZELLIKLERI'nde.
   avantajlar  : Detay sayfasındaki avantajlar listesi, her madde bir cümle.
   katalog     : PDF'in yolu, örnek "katalog/model-1.pdf". Boşsa indirme butonu yerine
                 "[PDF katalog eklenecek]" yazar.
   ========================================================== */

const URUNLER = [
  {
    id: "model-1",
    model: "[Model 1]",
    kategori: "ayakli",
    onecikan: true,
    aciklama: "[Ürünün kısa tanıtımı: hangi parçalar ve hangi üretim adedi için uygun]",
    gorseller: [
      { yol: "img/urun1-aci.webp", alt: "Kırmızı kumanda panolu, antrasit gövdeli pnömatik ayaklı punta kaynak makinesi, yandan görünüm" },
    ],
    ozellikler: {
      guc: "[değer]", kol: "[değer]", kapasite: "[değer]", kuvvet: "[değer]",
      besleme: "[değer]", sogutma: "[değer]", hava: "[değer]", agirlik: "[değer]",
    },
    avantajlar: ["[Avantaj 1]", "[Avantaj 2]", "[Avantaj 3]"],
    katalog: "",
  },
  {
    id: "model-2",
    model: "[Model 2]",
    kategori: "ayakli",
    onecikan: false,
    aciklama: "[Ürünün kısa tanıtımı: hangi parçalar ve hangi üretim adedi için uygun]",
    gorseller: [
      { yol: "img/urun2-aci.webp", alt: "Tek kafalı pnömatik ayaklı punta kaynak makinesi, yandan görünüm" },
      { yol: "img/urun2-on.webp", alt: "Tek kafalı pnömatik ayaklı punta kaynak makinesi, önden görünüm" },
    ],
    ozellikler: {
      guc: "[değer]", kol: "[değer]", kapasite: "[değer]", kuvvet: "[değer]",
      besleme: "[değer]", sogutma: "[değer]", hava: "[değer]", agirlik: "[değer]",
    },
    avantajlar: ["[Avantaj 1]", "[Avantaj 2]", "[Avantaj 3]"],
    katalog: "",
  },
  {
    id: "model-3",
    model: "[Model 3]",
    kategori: "ayakli",
    onecikan: true,
    aciklama: "[Ürünün kısa tanıtımı: hangi parçalar ve hangi üretim adedi için uygun]",
    gorseller: [
      { yol: "img/urun3-aci.webp", alt: "Çift silindirli, iki elektrot kafalı ayaklı punta kaynak makinesi, yandan görünüm" },
      { yol: "img/urun3-on.webp", alt: "Çift silindirli, iki elektrot kafalı ayaklı punta kaynak makinesi, önden görünüm" },
    ],
    ozellikler: {
      guc: "[değer]", kol: "[değer]", kapasite: "[değer]", kuvvet: "[değer]",
      besleme: "[değer]", sogutma: "[değer]", hava: "[değer]", agirlik: "[değer]",
    },
    avantajlar: ["[Avantaj 1]", "[Avantaj 2]", "[Avantaj 3]"],
    katalog: "",
  },
  {
    id: "model-4",
    model: "[Model 4]",
    kategori: "ayakli",
    onecikan: true,
    aciklama: "[Ürünün kısa tanıtımı: hangi parçalar ve hangi üretim adedi için uygun]",
    gorseller: [
      { yol: "img/urun4-aci.webp", alt: "Beş elektrot kafalı, çelik çerçeve gövdeli punta kaynak makinesi, yandan görünüm" },
      { yol: "img/urun4-on.webp", alt: "Beş elektrot kafalı, çelik çerçeve gövdeli punta kaynak makinesi, önden görünüm" },
    ],
    ozellikler: {
      guc: "[değer]", kol: "[değer]", kapasite: "[değer]", kuvvet: "[değer]",
      besleme: "[değer]", sogutma: "[değer]", hava: "[değer]", agirlik: "[değer]",
    },
    avantajlar: ["[Avantaj 1]", "[Avantaj 2]", "[Avantaj 3]"],
    katalog: "",
  },
  /* Fotoğrafı ve bilgisi henüz olmayan modeller. Göstermek için bu yorumun başındaki ve sonundaki işaretleri silin.
  {
    id: "model-5",
    model: "[Model 5]",
    kategori: "ayakli",
    onecikan: false,
    aciklama: "[Ürünün kısa tanıtımı: hangi parçalar ve hangi üretim adedi için uygun]",
    gorseller: [
    ],
    ozellikler: {
      guc: "[değer]", kol: "[değer]", kapasite: "[değer]", kuvvet: "[değer]",
      besleme: "[değer]", sogutma: "[değer]", hava: "[değer]", agirlik: "[değer]",
    },
    avantajlar: ["[Avantaj 1]", "[Avantaj 2]", "[Avantaj 3]"],
    katalog: "",
  },
  {
    id: "model-6",
    model: "[Model 6]",
    kategori: "ayakli",
    onecikan: false,
    aciklama: "[Ürünün kısa tanıtımı: hangi parçalar ve hangi üretim adedi için uygun]",
    gorseller: [
    ],
    ozellikler: {
      guc: "[değer]", kol: "[değer]", kapasite: "[değer]", kuvvet: "[değer]",
      besleme: "[değer]", sogutma: "[değer]", hava: "[değer]", agirlik: "[değer]",
    },
    avantajlar: ["[Avantaj 1]", "[Avantaj 2]", "[Avantaj 3]"],
    katalog: "",
  },
  */
];

/* Kategoriler. Tek kategori varken ürünler sayfasında filtre butonları görünmez.
   Yeni bir kategori eklenince (örnek: askılı) butonlar kendiliğinden çıkar.
   Kategori çizimi (aşağıdaki örnekte img/askili-punta.svg) img/ klasörüne eklenmelidir:
   { kod: "askili", ad: "Askılı Punta Makineleri", tekil: "Askılı punta makinesi",
     gorsel: "img/askili-punta.svg", gorselAlt: "Askılı punta kaynak makinesi çizimi" }, */
const URUN_KATEGORILERI = [
  { kod: "ayakli", ad: "Ayaklı Punta Makineleri", tekil: "Ayaklı punta makinesi",
    gorsel: "img/ayakli-punta.svg", gorselAlt: "Ayaklı punta kaynak makinesi çizimi" },
];

/* Teknik özellikler ve sırası. Detay sayfasındaki tablo hepsini gösterir,
   ürün kartları yalnızca kartta: true olanları. */
const URUN_OZELLIKLERI = [
  { kod: "guc", ad: "Güç", kartta: true },
  { kod: "kol", ad: "Kol boyu", kartta: true },
  { kod: "kapasite", ad: "Kaynak kapasitesi", kartta: true },
  { kod: "kuvvet", ad: "Elektrot kuvveti" },
  { kod: "besleme", ad: "Besleme gerilimi" },
  { kod: "sogutma", ad: "Soğutma", kartta: true },
  { kod: "hava", ad: "Çalışma hava basıncı" },
  { kod: "agirlik", ad: "Ağırlık" },
];
