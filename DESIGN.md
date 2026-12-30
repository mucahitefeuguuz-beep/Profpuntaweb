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
| Vitra | Beyaz üst menü, logo ve menü solda yan yana, sağ üstte küçük gri satır, menünün hemen altında tam genişlik görsel | Yazı tipi, ikonlar, metin |

Referanslar yalnızca his içindir; logo, görsel, video veya metinleri kullanılmaz. Ekran görüntüleri `assetsrefs/` klasöründedir; git'e ve yayına gitmez.

## 2. Sayfa akışı

1. **Üst menü:** beyaz
2. **Hero:** koyu, tam genişlik sahne; kaydırınca küçülür ve çevresinde beyaz galeri görünür
3. **Makine dizisi (sticky):** beş makine açık gri zeminde sırayla yan yana gelir
4. **Satır listesi:** tüm modeller, hover'da siyah önizleme ("Öne çıkan ürünler" kartlarının yerine)
5. **Rakamlar:** siyah bant
6. **Neden Profcu Punta** (beyaz), **Uygulama alanları** (açık gri), **Çalışma süreci** (beyaz), **SSS** (açık gri): kurallar bölüm 7'de
7. **Kapanış ve footer:** siyah

## 3. Görsel dil

### Renk

Ağırlık sırası: **1. beyaz, 2. siyah, 3. bordo.** Bordo hiçbir bölümün zemini olmaz.

| Rol | Değer | Nerede |
|---|---|---|
| Ana zemin | `#FFFFFF` | Üst menü, galeri duvarı, liste, bölümlerin çoğu |
| İkinci açık zemin | `#F4F4F4` | Galeri zemini, sırayla gelen bölümler, küçük görsel zemini |
| Önizleme paneli | `#F4F4F4` → `#E8E8E9` | Siyah pencerenin içindeki açık gri panel |
| Siyah | `#0E0E0E` | Metin, düğmeler, hero, önizleme penceresi, rakam bandı, kapanış, footer |
| İkincil metin | `#55565A` | Açıklamalar, teknik değerler |
| İnce çizgi | `#DCDCDE` | Satır ve bölüm ayraçları |
| Bordo | `#7A1F2B` | Yalnızca aşağıdaki detaylar |

Bordonun izinli olduğu yerler:

- **Seçili çizgi:** menüde bulunulan sayfa, listede seçili satır, makine dizisinin altında uzayan çizgi
- **Vurgu:** çizimlerde ve ikonlarda punta noktası
- **Düğme detayı:** ana düğme siyahtır (koyu zeminde beyaz); altında 3 px bordo çizgi durur, üstüne gelince düğmeyi doldurur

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

- Her zaman beyaz; saydamlaşmaz. Kaydırınca altında ince gri çizgi belirir; masaüstünde 12 px incelir ve logo 0,9'a iner. İncelme yalnızca `clip-path` ve `transform` ile yapılır, yükseklik değişmez (CLS 0). Telefonda incelmez.
- Logo açılışta maske içinden aşağıdan girer; üstüne gelince veya klavyeyle seçilince altında 2 px `#5A141E` çizgi soldan açılır. Üçü de 550 ms, `cubic-bezier(0.22, 1, 0.36, 1)`. Hareket azaltmada giriş, incelme ve ölçek yoktur.
- Masaüstünde 92 px: solda `img/logo-koyu.webp` (siyah yazılı logo), yanında menü; sağda siyah **Teklif Al**, üstünde küçük gri konum ve telefon.
- Ana sayfada logo bir düğmedir: basınca PROFCU / PUNTA MAKİNE yazısı sağdan sola simgeye katlanır, yeniden basınca açılır (500 ms, `cubic-bezier(0.22, 1, 0.36, 1)`). Logonun yeri hep tam genişlikte kalır, linkler oynamaz. Ana sayfaya dönüş "Ana Sayfa" linkindedir; diğer sayfalarda logo ana sayfaya gider.
- Telefonda 68 px, menü beyaz tam ekran açılır.
- Diğer sayfalarda üst menü onaya kadar siyah kalır.

## 4. Hero sahnesi

- **Medya tek yerden yönetilir: `js/hero-medya.js`.** Videoya geçmek için dosya `assets/media/` altına konur ve `video` satırına yolu yazılır; başka değişiklik gerekmez.
- Yükseklik: ekran eksi üst menü (`svh`, `vh` yedeğiyle). Yazı sol altta.
- İçerik: başlık, tek cümle, **Ücretsiz Teklif Al** ve **Ürünleri İncele**.
- Video sessiz, 8–15 saniye. Masaüstünde en fazla 4 MB, mobilde en fazla 1,5 MB.
- Fotoğraf her zaman vardır ve LCP öğesidir. Video sayfa yüklendikten sonra iner; oynayana kadar ve hata olursa fotoğraf görünür.
- Video varken duraklat düğmesi zorunludur.
- Hareket azaltma veya veri tasarrufu açıksa video indirilmez.
- Karartma hafiftir ve yalnızca yazı bloğunun arkasındadır; başlığın kontrastı en az 4,5:1 olmalıdır. Cam kutu veya tüm ekranı kaplayan perde yoktur.
- Yazının sol payı `clamp(1.25rem, 5vw, 4.5rem)`; geniş ekranda logonun hizasına oturur. Alt cümle makinenin donanımını söyler: fikstür, bakır-pirinç iletkenlik, punta mühendisliği.

## 5. Geçiş ve sticky vitrin

**Kütüphane:** framer-motion `useScroll` + `useTransform`. React yalnızca hero, makine dizisi, satır listesi ve Uygulama alanları destesinde vardır.

### Yapı

- Kaynak: `vitrin-kaynak/src/` ve `components/`. `npm run build` (esbuild) iki çıktı verir: `js/ana-vitrin.js` ve `index.html` içindeki hazır HTML.
- Site kökü düz statik kalır, `public_html` içine olduğu gibi yüklenir. `vitrin-kaynak/` ve `components/` yüklenmez.
- Hazır HTML sayesinde içerik JavaScript olmadan da görünür. `js/urunler.js` değişirse sayfa derlemeden de güncel veriyi gösterir; hazır HTML'in yenilenmesi için derleme çalıştırılır.
- Dış kapsayıcı kaydırma mesafesini verir: hero için 60vh, dizi için model başına 42vh.
- Kaydırma sırasında React state güncellenmez, değerler `MotionValue` olarak kalır.

### Hareket

- Hero çıkışı: sahne `scale` 1 → 0,86, içindeki medya 1 → 1,12; galeri duvarı kenarlardan görünür.
- Makineler: `opacity` ve 40 px `y`; altlarındaki bordo çizgi `scaleX` ile uzar. Döndürme, zıplama ve parlama yok.
- Yalnızca `transform`, `opacity` ve `clip-path` canlandırılır.
- Kaydırma ele geçirilmez: scroll-jacking ve zorunlu snap yok.

### Sticky güvenliği

- Sticky öğenin hiçbir üst kapsayıcısında `overflow: hidden`, `auto` veya `scroll` bulunmaz.
- Taşma kırpılacaksa `overflow: clip` kullanılır ya da kırpma sticky öğenin **içindeki** katmana verilir.
- Sticky kuralının medya sorgusu `css/ana-sayfa.css` ile `vitrin-kaynak/src/kancalar.js` içinde aynı olmalıdır.
- Sticky öğenin kapsayıcısı ondan uzun olmalıdır; flex veya grid içindeyse `align-self: start` gerekebilir.

### Mobil

- 900 px altında sabitleme yoktur ve makine dizisi gösterilmez; makineler satır listesinde küçük görselleriyle durur, aynı liste iki kez uzamaz.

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
- Fareyle üstüne gelinen satır tersine döner (altı maddede de): zemin `#0B0B0D`, başlık ve ikon çizgisi `#FFFFFF`, açıklama `#E5E7EB`, üst ve alt çizgi `#5A141E`. Süre 650 ms, `cubic-bezier(0.22, 1, 0.36, 1)`. Yalnızca `(hover: hover) and (pointer: fine)`; dokunmatikte yoktur, hareket azaltmada anında değişir. Siyah satırın karesi her zaman vitrindedir.
- Aynı anda (550 ms, aynı eğri) başlık 6 px sağa kayar, alttaki 2 px `#5A141E` çizgi soldan uzar, vitrindeki kare `scale(1.03)` büyür. **Tetikleyici yalnızca soldaki metin satırıdır; görselin üstüne gelmek hiçbir şeyi oynatmaz.** Hareket azaltmada kayma ve büyüme yoktur. Vitrin paneli köşelidir (0 px).
- **Bu vitrinde makine fotoğrafı kullanılmaz.** Beş görsel vardır (`assets/media/why-*.webp`): sac levhalar (yerli üretim ve özel üretim), alet çantası (servis), bakır elektrotlar (yedek parça), sevkiyat sandığı (teslimat), eldivenli eller (eğitim).
- Görseller yapay zekâyla üretildi (fal.ai, Nano Banana 2), alt yazısı "Temsili görsel" ile biter. Işık dili ortaktır: açık gri galeri zemini, kömür gölge, tek ince bordo çizgi. Yüz, makine gövdesi ve yazı bulunmaz.
- Telefonda vitrin üst menünün altında sabit kalır, maddeler altından akar.

### Uygulama alanları

- Beş kartlık yelpaze destesi. Bileşen `components/CardStack.tsx`, içerik ve çizimler `vitrin-kaynak/src/UygulamaAlanlari.jsx`. Metin değişince `npm run build` gerekir.
- Öndeki kart siyahtır, ayırıcı çizgisi açık bordo olur. Arkadaki kartlar beyaz, ince gri çerçevelidir ve çizimi gösterir. Gölge ve yuvarlak köşe yoktur.
- Kart öne gelince çizim yerini fotoğrafa bırakır. Beş fotoğraf vardır (`assets/media/alan-*.webp`, yapay zekâ): takviye sacı, çamaşır makinesi sac gövdesi, dolap, tel sepet, kafes kiriş. Işık dili ortaktır: antrasit metal, soğuk gri üst ışık, tek ince bordo kontur.
- Fotoğraf 16:10'dur; konu ortada ve üstte, altı koyu ve boş olur, altı ve üstü maskeyle kartın siyahına karışır. Sağ üstte "Temsili görsel" yazar. Fotoğraf `UygulamaAlanlari.jsx` içindeki `foto` satırından gelir; satır silinirse kart önde de çizimi gösterir (beyaz çizgi, sırayla atılan punta noktaları).
- Kart; tıklama, sürükleme, alttaki noktalar veya sol/sağ ok tuşlarıyla değişir. Kendiliğinden dönmez.
- Arkadaki karta basmak onu öne getirir; öndeki kartın tamamı model sayfasına bağlantıdır. Sürükleme bağlantıyı açmaz, dikey kaydırmayı engellemez.
- Klavyede yalnızca öndeki kartın bağlantısı sekme sırasındadır. JavaScript yoksa kartlar yan yana dizilir, hepsi okunur.
- React bu bölüme yaklaşınca bağlanır; sayfanın açılışını yavaşlatmaz.
- Döndürme ve yay hareketi yalnızca bu bölümde vardır. Hareket azaltmada kartlar anında yer değiştirir.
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
- [ ] Uygulama kartlarının beşi de fareyle, klavyeyle ve dokunmatikte öne getirilip okunabiliyor
- [ ] Diğer sayfalar bozulmadı

## 11. Kararlar

1. React + framer-motion yalnızca ana sayfadaki hero, vitrin ve Uygulama alanları destesinde; site statik kalır.
2. Hero'da koyu makro metal görseli (`assets/media/hero-profcu-dark-macro.webp`, telefonda `-mobil`); video kapalı, sonra `js/hero-medya.js` üzerinden açılır. Eski kıvılcım fotoğrafı `img/giris.webp` ve `img/giris-k.webp` yedekte durur.
3. Satır listesinde beş model; uygulama alanları ayrı bölüm.
4. Siyah önizlemenin içinde açık gri panel.
5. Önce ana sayfa. Diğer sayfalara beyaz üst menü ve yeni palet, onaydan sonra.
