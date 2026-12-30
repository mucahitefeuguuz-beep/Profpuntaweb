# DESIGN.md: Ana Sayfa Yeniden Tasarımı

- **Branch:** `redesign/hero-vitrin`
- **Kapsam:** yalnızca ana sayfa (`index.html`). Diğer sayfalar onaydan sonra.
- **Durum:** uygulandı (30.12.2026), onay bekliyor.

Bu branch'te tasarımın tek kaynağı bu dosyadır. Eski brief ve dokümanlardaki tasarım kuralları geçersizdir. Çelişki olursa bu dosya geçerlidir.

## 1. Yön

Karanlık bir kaynak sahnesiyle açılan, kaydırdıkça aydınlık bir galeriye dönüşen sayfa.

| Referans | Alınacak | Alınmayacak |
|---|---|---|
| Anduril | Tam ekran sahne, az ve büyük yazı, kendinden emin sessizlik | Askeri dil, HUD süsleri, sahte teknik veri |
| Flex-N-Gate | Bölümlerin birbirine bağlandığı akıcı geçiş hissi | Yerleşimin, metnin veya görsellerin kopyası |
| Galeri mimarisi | Beyaz ve açık gri yüzey, geniş boşluk, tek odak nesne | Kart kalabalığı, gölge, süs amaçlı degrade |
| Vitra | Logo ve menü solda yan yana, sağ üstte küçük gri satır, menünün hemen altında tam genişlik görsel | Yazı tipi, ikonlar, metin |

Referanslar yalnızca his içindir; logo, görsel, video veya metinleri kullanılmaz. Ekran görüntüleri `assetsrefs/` klasöründedir; git'e ve yayına gitmez.

## 2. Sayfa akışı

1. **Üst menü:** koyu
2. **Hero:** koyu, tam genişlik sahne; kaydırınca yerinde durur, sonraki bölüm perde gibi üstüne biner
3. **Makine dizisi (sticky):** hero'yu örten perde. Koyu başlık bandıyla gelir, altındaki beyaz sahnede beş makine sırayla yan yana dizilir
4. **Satır listesi:** tüm modeller, hover'da siyah önizleme ("Öne çıkan ürünler" kartlarının yerine)
5. **Rakamlar:** siyah bant
6. **Neden Profcu Punta** (beyaz), **Uygulama alanları** (açık gri), **Çalışma süreci** (beyaz), **SSS** (açık gri): kurallar bölüm 7'de
7. **Kapanış ve footer:** siyah

## 3. Görsel dil

### Renk

Ağırlık sırası: **1. beyaz, 2. siyah, 3. bordo.** Bordo hiçbir bölümün zemini olmaz.

| Rol | Değer | Nerede |
|---|---|---|
| Ana zemin | `#FFFFFF` | Galeri duvarı, liste, bölümlerin çoğu |
| İkinci açık zemin | `#F4F4F4` | Galeri zemini, sırayla gelen bölümler, küçük görsel zemini |
| Önizleme paneli | `#F4F4F4` → `#E8E8E9` | Siyah pencerenin içindeki açık gri panel |
| Siyah | `#0E0E0E` | Metin, düğmeler, hero, önizleme penceresi, rakam bandı, kapanış, footer |
| Koyu mimari | `#0B0B0D`, `#181B20` | Üst menü ve hero geçişi; telefon menüsünün paneli |
| Mat bordo | `#5A141E` | Üst menüde seçili ve üstüne gelinen linkin alt çizgisi, Teklif Al, hero'daki ana düğme |
| İkincil metin | `#55565A` | Açıklamalar, teknik değerler |
| İnce çizgi | `#DCDCDE` | Satır ve bölüm ayraçları |
| Bordo | `#7A1F2B` | Yalnızca aşağıdaki detaylar |

Bordonun izinli olduğu yerler:

- **Seçili çizgi:** menüde bulunulan sayfa, listede seçili satır, makine dizisinin altında uzayan çizgi
- **Vurgu:** çizimlerde ve ikonlarda punta noktası
- **Düğme detayı:** üst menü ve hero dışında ana düğme siyahtır (koyu zeminde beyaz); altında 3 px bordo çizgi durur, üstüne gelince düğmeyi doldurur

Odak halkası açık zeminde siyah veya bordo, koyu zeminde beyazdır. Turuncu yalnızca fotoğraf, video ve kaynak animasyonundan gelir.

### Yazı

- Başlık Montserrat 500 (ince ve büyük), alt başlık 600, metin ve menü Inter. Yeni yazı tipi eklenmez.
- Hero başlığı geniş ekranda iki satır, `clamp(2.125rem, 0.9rem + 3.9vw, 5.25rem)`, normal cümle düzeninde.
- Teknik değerlerde `tabular-nums`.
- Bölüm başlıklarının üstüne çizgi, numara veya küçük etiket konmaz.

### Yüzey

- Köşe 0–4 px. Gölge yok; ayrım boşluk ve 1 px çizgiyle yapılır.
- Bölüm boşluğu `clamp(4.5rem, 3rem + 6vw, 9rem)`.

### Üst menü

- Ana sayfada menü, hero'nun `section`'ı içindedir ve görselin üstünde durur (`components/ResponsiveHeroBanner.tsx`). En üstte şeffaftır; arkasında yukarıdan inen koyu bir geçiş vardır, çizgi yoktur. Sayfa kayınca veya telefonda menü açılınca düz `#0B0B0D` olur, altına ince `#2B2C30` çizgi gelir ve ekranın üstünde kalır.
- Bulanıklık (blur) ve yuvarlak kapsül yoktur. Masaüstünde kaydırınca 12 px incelir ve logo 0,9'a iner. İncelme yalnızca `clip-path` ve `transform` ile yapılır, yükseklik değişmez (CLS 0). Telefonda incelmez.
- Linklerin zemini ve kutusu yoktur. Açık gri (`#C4C6CB`) durur; seçili ve üstüne gelinen link beyaza döner, altında soldan 2 px `#5A141E` çizgi açılır. Bu bordo koyu zeminde soluktur (kontrast 1,45:1): yazı rengi olarak kullanılmaz ve tek başına durum bildirmez.
- Logo açılışta maske içinden aşağıdan girer. Altında çizgi yoktur; klavyeyle seçilince beyaz odak çerçevesi görünür. Giriş ve incelme 550 ms, `cubic-bezier(0.22, 1, 0.36, 1)`. Hareket azaltmada giriş, incelme ve ölçek yoktur.
- Masaüstünde 92 px: solda `img/logo.webp` (beyaz yazılı logo, `aria-label="PROFCU"`); linkler ortada, hero yazısıyla aynı eksende; `#5A141E` köşeli **Teklif Al** linklerden ayrı, sağ kenarda. Konum ve telefon yalnızca telefon menüsünün altında görünür.
- Telefonda 68 px, menü `#181B20` tam ekran panel olarak açılır. Menüyü `js/main.js` yönetir, React'i beklemez.
- Diğer sayfaların siyah üst menüsüne henüz dokunulmadı.

## 4. Hero sahnesi

- **Medya tek yerden yönetilir: `js/hero-medya.js`.** Videoya geçmek için dosya `assets/media/` altına konur ve `video` satırına yolu yazılır; başka değişiklik gerekmez.
- Yükseklik: tam ekran (`svh`, `vh` yedeğiyle); fotoğraf sayfanın en üstünden, menünün arkasından başlar. Yazı ortada.
- İçerik (`components/ResponsiveHeroBanner.tsx`): iki satır başlık, tek cümle, **Ücretsiz Teklif Al** ve **Ürünleri İncele**. Köşeler 0 px. İş ortağı logoları yoktur; gerçek referans gelmeden eklenmez.
- Başlığın üstünde rozet yoktur (kullanıcı kaldırttı). Başlık, cümle ve düğmeler açılışta sırayla belirir (`animate-fade-slide-in-*`, 700 ms, 100 ms arayla). Hareket azaltmada baştan yerindedir.
- Video sessiz, 8–15 saniye. Masaüstünde en fazla 4 MB, mobilde en fazla 1,5 MB.
- Fotoğraf her zaman vardır ve LCP öğesidir. Video sayfa yüklendikten sonra iner; oynayana kadar ve hata olursa fotoğraf görünür.
- Video varken duraklat düğmesi zorunludur.
- Hareket azaltma veya veri tasarrufu açıksa video indirilmez.
- Görselin tamamını koyu bir geçiş kaplar (`#0B0B0D`, üstte %15, ortada %58, altta %76). Yazıların kontrastı en az 4,5:1 olmalıdır; görsel değişirse yeniden ölçülür.
- Alt cümle makinenin donanımını söyler: fikstür, bakır-pirinç iletkenlik, punta mühendisliği.

## 5. Geçiş ve sticky vitrin

**Kütüphane:** framer-motion `useScroll` + `useTransform`. React yalnızca hero, makine dizisi, satır listesi ve Uygulama alanları kartlarında vardır.

### Yapı

- Kaynak: `vitrin-kaynak/src/` ve `components/`. `npm run build` (esbuild) iki çıktı verir: `js/ana-vitrin.js` ve `index.html` içindeki hazır HTML.
- Site kökü düz statik kalır, `public_html` içine olduğu gibi yüklenir. `vitrin-kaynak/` ve `components/` yüklenmez.
- Hazır HTML sayesinde içerik JavaScript olmadan da görünür. `js/urunler.js` değişirse sayfa derlemeden de güncel veriyi gösterir; hazır HTML'in yenilenmesi için derleme çalıştırılır.
- Dış kapsayıcı kaydırma mesafesini verir: dizi için model başına 42vh. Hero perdesi sayfaya mesafe eklemez.
- Kaydırma sırasında React state güncellenmez, değerler `MotionValue` olarak kalır.

### Hareket

- Hero çıkışı (perde): sahne ekranın üstüne yapışır, `.vitrin-perde` kaydırma kadar yükselip onu örter. Medya `scale` 1 → 1,06; koyuluk ortalama 0,55 → 0,72 (ek siyah katman 0 → 0,37). Sahnenin kendisi ölçeklenmez.
- Perdenin zemini `#0B0B0D`, üst çizgisi 1px `#5A141E`, köşesi 0. Makine sahnesi beyaz kalır: fotoğrafların zemini beyazdır, siyahta koyu gövde kaybolur.
- Katman sırası: hero sahnesi 10, perde 20, üst menü 50. `.hero` bölümüne `z-index`, `transform` veya `isolation` verilmez; verilirse menü perdenin altında kalır.
- Perde, hareket azaltma açıkken ve 34em'den (544 px) alçak ekranda kapalıdır; sayfa normal akar. Alçak ekranda perde, hero düğmelerini görünmeden örterdi.
- Klavye odağı perdenin altında kalan bir hero düğmesine gelirse sayfa başa döner.
- Makineler: `opacity` ve 40 px `y`; altlarındaki bordo çizgi `scaleX` ile uzar. Döndürme, zıplama ve parlama yok.
- Yalnızca `transform`, `opacity` ve `clip-path` canlandırılır.
- Kaydırma ele geçirilmez: scroll-jacking ve zorunlu snap yok.

### Sticky güvenliği

- Sticky öğenin hiçbir üst kapsayıcısında `overflow: hidden`, `auto` veya `scroll` bulunmaz.
- Taşma kırpılacaksa `overflow: clip` kullanılır ya da kırpma sticky öğenin **içindeki** katmana verilir.
- Sticky kurallarının medya sorguları `css/ana-sayfa.css` ile `vitrin-kaynak/src/kancalar.js` içinde aynı olmalıdır (hero: `PERDE`, dizi: `HAREKETLI`).
- Sticky öğenin kapsayıcısı ondan uzun olmalıdır; flex veya grid içindeyse `align-self: start` gerekebilir.

### Mobil

- Hero perdesi telefonda da çalışır. Makine dizisi 900 px altında sabitlenmez ve gösterilmez; makineler satır listesinde küçük görselleriyle durur, aynı liste iki kez uzamaz.

## 6. Satır listesi

Her model tek satırdır: model adı, güç (kVA), çalışma sistemi, küçük görsel. Sıra numarası yok, çünkü modeller bir sıra izlemez. Ortak "PROFCU … Kaynak Makinesi" sözcükleri satırda gizli, önizlemede tam yazılır. Veri `js/urunler.js` içindeki `URUNLER` listesinden gelir, elle kopyalanmaz.

### Masaüstü: `(hover: hover) and (pointer: fine)`

- Hover'da siyah/koyu önizleme penceresi açılır: makine görseli, model adı ve iki teknik değer.
- Pencere listenin sağındaki küçük görsellerin yerinde, üstüne gelinen satırdan açılır; yazıların üstünü örtmez. `pointer-events: none`.
- Açılma 180–240 ms. Satır değişince pencere kapanıp açılmaz, içeriği geçiş yapar.
- Klavye odağı hover ile aynı önizlemeyi açar; `Esc` kapatır.

### Tıklama

- Satırın tamamı gerçek bir `<a href>` olur ve `urun-detay.html?id=...` sayfasına gider. Orta tık ve yeni sekmede açma çalışır.

### Mobil ve dokunmatik

- Hover kilidi yok: **ilk dokunuş** doğrudan sayfaya gider.
- Önizleme penceresi hiç oluşturulmaz. Satırda küçük görsel sabit görünür.
- Satır yüksekliği en az 64 px.
- Hover stilleri yalnızca yukarıdaki medya sorgusunun içinde yazılır.

### Görsel zemini (değişmez kural)

Makine siyahın üstüne doğrudan konmaz. **Siyah pencerenin içinde her zaman açık gri bir panel vardır** ve makine onun üstünde durur. Fotoğrafın beyaz zemini `mix-blend-mode: multiply` ile panele karışır: koyu gövde kaybolmaz, beyaz kutu görünmez.

## 7. Alt bölümler

Ortak dil: seçili öğenin çizgisi bordo olur ve soldan uzar. Görünüm `css/ana-sayfa.css`, davranış `js/ana-bolumler.js`. React yalnızca Uygulama alanları destesindedir.

### Neden Profcu Punta

- Maddeler solda, tek büyük dikey vitrin sağda sabit. Siyah çerçeve ve içinde açık gri panel, önizleme penceresiyle aynı dildedir.
- Kaydırılan maddenin başlığı siyah olur, diğerleri griye çekilir; vitrin o maddenin karesine geçer.
- Fareyle üstüne gelinen veya klavyeyle seçilen satırda koyu perde aşağıdan yukarı süpürür (altı maddede de): `#181B20`'den `#0B0B0D`'ye, 240 ms, `cubic-bezier(0.22, 1, 0.36, 1)`; ayrılınca aynı yoldan iner. Başlık ve ikon çizgisi `#FFFFFF`, açıklama `#E5E7EB`, alt çizgi `#5A141E`; hepsi perdeyle aynı anda değişir. Köşeler 0 px. Yalnızca `(hover: hover) and (pointer: fine)`; dokunmatikte yoktur, hareket azaltmada anında değişir. Koyu satırın karesi her zaman vitrindedir.
- Aynı anda (550 ms, aynı eğri) başlık 6 px sağa kayar, alttaki 2 px `#5A141E` çizgi soldan uzar, vitrindeki kare `scale(1.03)` büyür. **Tetikleyici yalnızca soldaki metin satırıdır; görselin üstüne gelmek hiçbir şeyi oynatmaz.** Hareket azaltmada kayma ve büyüme yoktur. Vitrin paneli köşelidir (0 px).
- **Bu vitrinde makine fotoğrafı kullanılmaz.** Beş görsel vardır (`assets/media/why-*.webp`): sac levhalar (yerli üretim ve özel üretim), alet çantası (servis), bakır elektrotlar (yedek parça), sevkiyat sandığı (teslimat), eldivenli eller (eğitim).
- Görseller yapay zekâyla üretildi (fal.ai, Nano Banana 2), alt yazısı "Temsili görsel" ile biter. Işık dili ortaktır: açık gri galeri zemini, kömür gölge, tek ince bordo çizgi. Yüz, makine gövdesi ve yazı bulunmaz.
- Telefonda vitrin üst menünün altında sabit kalır, maddeler altından akar.

### Uygulama alanları

- **Beş fotoğraf da her zaman tam görünür.** Kart kartın üstüne binmez; fotoğraf kırpılmaz, örtülmez, saydamlaşmaz ve üstüne gelince büyüyüp taşmaz.
- Bileşen `components/CardStack.tsx`, içerik `vitrin-kaynak/src/UygulamaAlanlari.jsx`. Metin değişince `npm run build` gerekir.
- 1200 px ve üstü: beşi tek sırada. 700-1199 px: üstte iki büyük, altta üç küçük. Bu genişliklerde not, güç ve model bağlantısı beş kartta da açıktır.
- Telefon (700 px altı): alt alta. Kapalı kartta küçük ama tam fotoğraf, ad ve açıklama; dokunulan kart siyah açılır.
- Üstüne gelince veya klavyeyle seçilince yalnızca yazı alanı koyulaşır: "Neden" satırlarındaki perdenin aynısı (`#181B20` → `#0B0B0D`, 240 ms, üstte 1px `#5A141E`). Fotoğraf değişmez. Gölge ve yuvarlak köşe yoktur (0 px).
- Beş fotoğraf (`assets/media/alan-*.webp`, 16:10, yapay zekâ): takviye sacı, çamaşır makinesi sac gövdesi, dolap, tel sepet, kafes kiriş. Işık dili ortaktır: antrasit metal, soğuk gri üst ışık, tek ince bordo kontur. Bölüm başlığının altında "Görseller temsilidir" yazar.
- Fotoğrafa basınca ayrı bir pencerede büyür (`<dialog>`); açılıp kapanınca kartlarda hiçbir şey değişmez.
- JavaScript yoksa beş kart ayrıntılarıyla açık durur. React bu bölüme yaklaşınca bağlanır; sayfanın açılışını yavaşlatmaz.
- Güç ve kol boyu `js/urunler.js` dosyasından gelir. Notlar ürün açıklamalarına dayanır, yeni teknik iddia eklenmez.

### Çalışma süreci

- Basamaklı adım rayı; bordo çizgi kaydırdıkça dolar, ulaşılan adımın dairesi siyah olur. Telefonda ray düz dikeydir.
- JavaScript kapalıyken veya hareket azaltma açıkken ray baştan doludur.

### SSS

- Aynı anda tek cevap açıktır. Açık sorunun üstünde bordo çizgi uzar, işaret bordoya döner, cevap yumuşakça belirir.

## 8. Hareket azaltma (zorunlu)

`prefers-reduced-motion: reduce` açıkken:

- Video indirilmez, poster gösterilir.
- Sticky vitrin normal akışlı listeye döner; uzun boş kaydırma alanı kalmaz.
- Ölçek, kayma ve kırpma hareketleri kapanır. Önizleme anında görünür.
- Hiçbir içerik veya bağlantı kaybolmaz.

`useReducedMotion` ve CSS medya sorgusu birlikte kullanılır. İki mod da ayrı ayrı test edilir.

## 9. İçerik ve güvenlik

- API anahtarı, token veya `.env` içeriği koda, dokümana ya da commit'e eklenmez.
- Teknik değer, referans veya müşteri adı uydurulmaz. `[değer]` gibi taslak alanlar vitrinde ve önizlemede gösterilmez.
- Yalnızca ayaklı makineler gösterilir.
- Kurulumu firmanın yaptığı yazılmaz; "kurulum aşamasında destek" denebilir.
- Makine görselleri yapay zekâyla üretilmez.
- fal.ai anahtarı yalnızca `.env.local` içindeki `FAL_KEY` değişkeninden okunur.
- Görsel üretimi otomatik veya toplu yapılmaz: her üretimden önce alan, sahne ve adet tek satırda sorulur; onaylanırsa sonuç `assets/media/` altına kaydedilir.

## 10. Kabul ölçütleri

- [ ] 360, 768, 1280 ve 1920 px genişlikte yatay taşma yok
- [ ] Sticky vitrin Chrome, Safari ve Firefox'ta çalışıyor
- [ ] Dokunmatikte tek dokunuş hedef sayfayı açıyor
- [ ] Tüm akış yalnızca klavyeyle kullanılabiliyor, odak görünür
- [ ] Hareket azaltma açıkken tüm içerik erişilebilir
- [ ] Mobilde LCP ≤ 2,5 sn, CLS ≤ 0,1
- [ ] JavaScript yüklenmezse başlık, düğmeler ve ürünler sayfasına bağlantı görünür
- [ ] Teklif, telefon ve WhatsApp bağlantıları çalışıyor
- [ ] Uygulama alanlarında beş fotoğraf da her genişlikte tam görünüyor; üstüne gelince hiçbiri kaybolmuyor
- [ ] Diğer sayfalar bozulmadı

## 11. Kararlar

1. React + framer-motion yalnızca ana sayfadaki hero, vitrin ve Uygulama alanları kartlarında; site statik kalır.
2. Hero'da koyu makro metal görseli (`assets/media/hero-profcu-dark-macro.webp`, telefonda `-mobil`); video kapalı, sonra `js/hero-medya.js` üzerinden açılır. Eski kıvılcım fotoğrafı `img/giris.webp` ve `img/giris-k.webp` yedekte durur.
3. Satır listesinde beş model; uygulama alanları ayrı bölüm.
4. Siyah önizlemenin içinde açık gri panel.
5. Önce ana sayfa. Diğer sayfalara yeni üst menü ve palet, onaydan sonra.
