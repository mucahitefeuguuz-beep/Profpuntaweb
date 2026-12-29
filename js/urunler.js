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
      guc: "[değer]", calisma: "[değer]", sogutma: "[değer]", kontrol: "[değer]",
      tip: "[değer]", yontem: "[değer]", kol: "[değer]", kapasite: "[değer]",
      kuvvet: "[değer]", besleme: "[değer]", hava: "[değer]", agirlik: "[değer]",
    },
    avantajlar: ["[Avantaj 1]", "[Avantaj 2]", "[Avantaj 3]"],
  },
  {
    id: "model-2",
    model: "PROFCU Dik Tip Punta Kaynak Makinesi",
    kategori: "ayakli",
    onecikan: false,
    aciklama: "Sac, tel ve çeşitli metal parçaların üst üste bindirilerek birleştirilmesi için.",
    gorseller: [
      { yol: "img/urun2-aci.webp", alt: "PROFCU dik tip, tek kafalı pnömatik punta kaynak makinesi, yandan görünüm" },
      { yol: "img/urun2-on.webp", alt: "PROFCU dik tip, tek kafalı pnömatik punta kaynak makinesi, önden görünüm" },
    ],
    // Kullanıcının verdiği bilgiler (29.12.2026). Boş kalanlar [değer]: bilgi gelince yazılır.
    ozellikler: {
      guc: "30 kVA", calisma: "Pnömatik", sogutma: "Su soğutmalı", kontrol: "Dijital",
      tip: "Elektronik punta kaynak makinesi", yontem: "Noktasal direnç (punta) kaynağı",
      kol: "[değer]", kapasite: "[değer]", kuvvet: "[değer]", besleme: "[değer]", hava: "[değer]", agirlik: "[değer]",
    },
    avantajlar: [
      "Elektrot baskısı hava pistonuyla kontrollü olarak sağlanır.",
      "Su soğutma, seri ve yoğun kaynakta aşırı ısınmayı önler.",
      "Kaynak zamanı ve akımı dijital / elektronik kontrol ünitesinden ayarlanır.",
    ],
  },
  {
    id: "model-3",
    model: "PROFCU Çift Pistonlu Alın Punta Kaynak Makinesi",
    kategori: "ayakli",
    onecikan: true,
    aciklama: "Tel, çubuk, boru veya profil gibi metal parçaların uç uca (alın alına) birleştirilmesi için.",
    gorseller: [
      { yol: "img/urun3-aci.webp", alt: "PROFCU çift pistonlu alın punta kaynak makinesi: iki dikey ve bir yatay silindir, yandan görünüm" },
      { yol: "img/urun3-on.webp", alt: "PROFCU çift pistonlu alın punta kaynak makinesi: iki dikey silindir ve bakır çeneler, önden görünüm" },
    ],
    // Kullanıcının verdiği bilgiler (29.12.2026; güç kullanıcının onayıyla 80 kVA). Boş kalanlar [değer].
    ozellikler: {
      guc: "80 kVA", calisma: "Çoklu pnömatik", sogutma: "Su soğutmalı", kontrol: "Mikroişlemcili",
      tip: "Pnömatik alın punta kaynak makinesi", yontem: "Alın kaynağı (uç uca)",
      kol: "[değer]", kapasite: "[değer]", kuvvet: "[değer]", besleme: "[değer]", hava: "[değer]", agirlik: "[değer]",
    },
    avantajlar: [
      "Parçalar 2 dikey silindirle sabitlenir, 1 yatay silindirle birbirine bastırılır.",
      "Bakır çeneler ve kablo sistemi su ile soğutulur.",
      "Kaynak, dijital mikroişlemcili / elektronik kontrol panelinden yönetilir.",
    ],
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
      guc: "[değer]", calisma: "[değer]", sogutma: "[değer]", kontrol: "[değer]",
      tip: "[değer]", yontem: "[değer]", kol: "[değer]", kapasite: "[değer]",
      kuvvet: "[değer]", besleme: "[değer]", hava: "[değer]", agirlik: "[değer]",
    },
    avantajlar: ["[Avantaj 1]", "[Avantaj 2]", "[Avantaj 3]"],
  },
  {
    id: "model-5",
    model: "PROFCU Pedallı Punta Kaynak Makinesi",
    kategori: "ayakli",
    onecikan: false,
    aciklama: "İnce ve orta kalınlıktaki sac, tel, kafes, küçük profil ve metal parçaların üst üste bindirilerek birleştirilmesi için.",
    gorseller: [
      // Orijinali img/orijinal/profcu_ayakli_punta_beyaz_zemin.jpg (1600×1600)
      { yol: "img/urun5-aci.webp", alt: "Kırmızı gövdeli PROFCU pedallı punta kaynak makinesi: uzun kollar ve ayak pedalı, yandan görünüm" },
    ],
    // Kullanıcının verdiği bilgiler (29.12.2026; güç kullanıcının onayıyla 30 kVA). Boş kalanlar [değer].
    ozellikler: {
      guc: "30 kVA", calisma: "Ayak pedalı", sogutma: "Su soğutmalı", kontrol: "Dijital",
      tip: "Mekanik / pedallı punta kaynak makinesi", yontem: "Noktasal direnç (punta) kaynağı",
      kol: "[değer]", kapasite: "[değer]", kuvvet: "[değer]", besleme: "[değer]", hava: "Gerekmez (pnömatik yok)", agirlik: "[değer]",
    },
    avantajlar: [
      "Elektrot baskısı operatörün ayak pedalıyla mekanik olarak sağlanır; basınçlı hava gerekmez.",
      "Kollar ve elektrot tutucular su ile soğutulur; yoğun kullanımda aşırı ısınmayı önler.",
      "Uzun erişimli pirinç/bakır alaşımlı kaynak kolları ve değiştirilebilir bakır elektrot uçları.",
      "Zaman ve akım, sağ yan paneldeki dijital / elektronik kontrol ünitesinden ayarlanır.",
    ],
  },
  /* Fotoğrafı ve bilgisi henüz olmayan model. Göstermek için bu yorumun başındaki ve sonundaki işaretleri silin.
  {
    id: "model-6",
    model: "[Model 6]",
    kategori: "ayakli",
    onecikan: false,
    aciklama: "[Ürünün kısa tanıtımı: hangi parçalar ve hangi üretim adedi için uygun]",
    gorseller: [
    ],
    ozellikler: {
      guc: "[değer]", calisma: "[değer]", sogutma: "[değer]", kontrol: "[değer]",
      tip: "[değer]", yontem: "[değer]", kol: "[değer]", kapasite: "[değer]",
      kuvvet: "[değer]", besleme: "[değer]", hava: "[değer]", agirlik: "[değer]",
    },
    avantajlar: ["[Avantaj 1]", "[Avantaj 2]", "[Avantaj 3]"],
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
  { kod: "calisma", ad: "Çalışma sistemi", kartta: true },
  { kod: "sogutma", ad: "Soğutma", kartta: true },
  { kod: "kontrol", ad: "Kontrol sistemi", kartta: true },
  { kod: "tip", ad: "Makine tipi" },
  { kod: "yontem", ad: "Kaynak yöntemi" },
  { kod: "kol", ad: "Kol boyu" },
  { kod: "kapasite", ad: "Kaynak kapasitesi" },
  { kod: "kuvvet", ad: "Elektrot kuvveti" },
  { kod: "besleme", ad: "Besleme gerilimi" },
  { kod: "hava", ad: "Çalışma hava basıncı" },
  { kod: "agirlik", ad: "Ağırlık" },
];
