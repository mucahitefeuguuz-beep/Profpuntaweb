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
   ozellikler  : Değeri birimiyle yazın: "50 kVA", "600 mm". Bilinmiyorsa "[değer]" (taslak görünür);
                 bu üründe yoksa null (o satır hiç görünmez). Hangi özelliğin kartta,
                 hangisinin yalnızca detay tablosunda görüneceği URUN_OZELLIKLERI'nde.
   avantajlar  : Detay sayfasındaki avantajlar listesi, her madde bir cümle.
   ========================================================== */

const URUNLER = [
  // Değerler kullanıcının verdiği bilgiler (29.12.2026). [değer] / [birim]: bilgi gelince yazılır.
  // null: o özellik bu üründe yok, kartta ve tabloda o satır hiç görünmez (ör. alın kaynağında kol boyu).
  {
    id: "model-1",
    model: "PROFCU 60 kVA Dik Punta Kaynak Makinesi",
    kategori: "ayakli",
    onecikan: true,
    aciklama: "[Ürünün kısa tanıtımı: hangi parçalar ve hangi üretim adedi için uygun]",
    gorseller: [
      { yol: "img/urun1-aci.webp", alt: "PROFCU 60 kVA dik punta kaynak makinesi: kırmızı kumanda panosu, antrasit gövde, yandan görünüm" },
    ],
    ozellikler: {
      guc: "60 kVA", calisma: "Pnömatik", sogutma: "Su soğutmalı", kontrol: "[değer]",
      tip: "Elektronik punta kaynak makinesi", yontem: "Noktasal direnç (punta) kaynağı",
      kol: "200–1000 mm", kapasite: "100 [birim]", elektrot: "Zirkonyum ve berilyum",
      besleme: "380 V", hava: "8 bar", agirlik: "255 kg",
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
    ozellikler: {
      guc: "45 kVA", calisma: "Pnömatik", sogutma: "Su soğutmalı", kontrol: "Dijital",
      tip: "Elektronik punta kaynak makinesi", yontem: "Noktasal direnç (punta) kaynağı",
      kol: "250 mm", kapasite: "100 [birim]", elektrot: "Zirkonyum ve berilyum",
      besleme: "380 V", hava: "8 bar", agirlik: "250 kg",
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
    ozellikler: {
      guc: "60 kVA", calisma: "Çoklu pnömatik", sogutma: "Su soğutmalı", kontrol: "Tristör kontrollü",
      tip: "Pnömatik alın punta kaynak makinesi", yontem: "Alın kaynağı (uç uca)",
      kol: null, kapasite: "100 [birim]", elektrot: "Zirkonyum ve berilyum",
      besleme: "380 V", hava: "6–8 bar", agirlik: "250 kg",
    },
    avantajlar: [
      "Parçalar 2 dikey silindirle sabitlenir, 1 yatay silindirle birbirine bastırılır.",
      "Bakır çeneler ve kablo sistemi su ile soğutulur.",
      "Kaynak, mikroişlemcili ve tristör kontrollü panelden yönetilir.",
    ],
  },
  {
    id: "model-4",
    model: "PROFCU Özel Izgara Kaynak Makinesi",
    kategori: "ayakli",
    onecikan: true,
    aciklama: "[Ürünün kısa tanıtımı: hangi parçalar ve hangi üretim adedi için uygun]",
    gorseller: [
      { yol: "img/urun4-aci.webp", alt: "PROFCU özel ızgara kaynak makinesi: beş elektrot kafalı, çelik çerçeve gövde, yandan görünüm" },
      { yol: "img/urun4-on.webp", alt: "PROFCU özel ızgara kaynak makinesi: beş elektrot kafalı, çelik çerçeve gövde, önden görünüm" },
    ],
    ozellikler: {
      guc: "120 kVA", calisma: "Pnömatik", sogutma: "Su soğutmalı", kontrol: "Dijital, tristör kontrollü",
      tip: "Özel üretim", yontem: "DC kaynak",
      kol: "Özel", kapasite: "100 [birim]", elektrot: "Zirkonyum ve berilyum",
      besleme: "[değer]", hava: "[değer]", agirlik: "450 kg",
    },
    avantajlar: ["Kaynak, dijital mikroişlemcili ve tristör kontrollü panelden yönetilir.", "[Avantaj 2]", "[Avantaj 3]"],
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
    ozellikler: {
      guc: "10 / 20 / 30 kVA", calisma: "Ayak pedalı", sogutma: "Su soğutmalı", kontrol: "Dijital, 5 kademeli",
      tip: "Mekanik / pedallı punta kaynak makinesi", yontem: "Noktasal direnç (punta) kaynağı",
      kol: "450–1000 mm", kapasite: "100 [birim]", elektrot: "Zirkonyum, ayak basmalı",
      besleme: "380 V", hava: "Gerekmez; isteğe göre pnömatik yapılır", agirlik: "180 kg",
    },
    avantajlar: [
      "Elektrot baskısı operatörün ayak pedalıyla mekanik olarak sağlanır; basınçlı hava gerekmez.",
      "İsteğe göre pnömatik baskılı olarak da yapılır.",
      "Kollar ve elektrot tutucular su ile soğutulur; yoğun kullanımda aşırı ısınmayı önler.",
      "Uzun erişimli pirinç/bakır alaşımlı kaynak kolları ve değiştirilebilir bakır elektrot uçları.",
      "Kaynak, sağ yan paneldeki 5 kademeli dijital mikroişlemcili kontrol ünitesinden ayarlanır.",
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
      elektrot: "[değer]", besleme: "[değer]", hava: "[değer]", agirlik: "[değer]",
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
  { kod: "elektrot", ad: "Elektrot malzemesi" },
  { kod: "besleme", ad: "Besleme gerilimi" },
  { kod: "hava", ad: "Çalışma hava basıncı" },
  { kod: "agirlik", ad: "Ağırlık" },
];
