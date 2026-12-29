@PROFCU-PUNTA-BRIEF.md

# Profcu Punta web sitesi: çalışma notları

Brief yukarıda içe aktarılır ve proje talimatıdır. Bu dosya brief'i tekrar etmez: kodun bugünkü durumunu, tasarım sistemini ve sırada ne olduğunu anlatır. Brief ile bu dosya çelişirse kullanıcıya sor.

## Teknik kural

- Yalnızca sade HTML, CSS ve JavaScript. Framework, paket, derleme adımı ve Node.js kullanma.
- Site, dosyalar statik bir hostinge olduğu gibi yüklenince çalışmalı. Bağlantılar göreli olsun.
- Bilgisayarda Node.js kurulu ama site onu kullanmaz. Tarayıcı kontrolleri Python + Playwright ile gerçek Chrome'da yapılır (`channel="chrome"`).
- Anahtar, şifre veya token hiçbir proje dosyasına yazılmaz. fal.ai anahtarı Windows kullanıcı ortam değişkeni `FAL_KEY` içindedir.

## Tasarım hedefi (kullanıcı, 25.12.2026)

Sonraki tasarım çalışmalarının yönü budur. Tasarım sistemiyle çelişen bir öneri çıkarsa uygulamadan önce kullanıcıya sor.

- **İzlenim:** Profcu Punta sıradan bir sanayi sitesi gibi görünmemeli. Premium, modern, güçlü, güvenilir ve uluslararası pazara hitap eden bir makine üreticisi markası izlenimi vermeli.
- **Referanslar:** Premium endüstriyel üretici web siteleri, modern Alman mühendislik firmalarının web tasarımları, minimalist ve güçlü ürün sunumları.
- **Renk paleti:** Antrasit, siyah, beyaz; bordo ve kontrollü kırmızı vurgular. Kullanıcı kararı (25.12.2026): mevcut tasarım renkleriyle (tasarım sistemi, Renkler) devam edilir. Fotoğraflardaki makinelerin parlak kırmızısı önemli değildir, siteye ayrı bir kırmızı eklenmez.
- **Tasarımda:**
  - Güçlü tipografi.
  - Geniş ve dengeli boşluklar.
  - Büyük ve kaliteli ürün görselleri.
  - Modern ürün kartları.
  - Gereksiz gölge ve aşırı yuvarlak köşe yok.
  - Güçlü görsel hiyerarşi.
  - Profesyonel mikro animasyonlar.
- **Mevcut durumla dikkat edilecek noktalar:**
  - Randevu takvimi olduğu gibi kalır (kullanıcı kararı, 25.12.2026). 24 px köşe ve büyük gölge yalnızca orada; yeni bileşenlere taşınmaz.
  - Tasarımı en çok taslak içerik zayıflatıyor (25.12.2026 analizi): `[X]`, `[Model 1]`, `[değer]`, boş Hakkımızda galerisi. Görsel iyileştirme bunları gizlememeli, bilgi uydurulmamalı.

## Sıradaki görev: ana sayfayı geliştirme (kullanıcının isteğinden yazılmış prompt, 25.12.2026)

Bu görev başlarken önce bu bölümü, "Tasarım hedefi"ni ve brief'i oku. Kod yazmadan önce 1. adımdaki planı kullanıcıya göster ve onay al.

**Amaç:** `index.html` ilk bakışta premium, güvenilir ve uluslararası bir makine üreticisi izlenimi versin. Ziyaretçi ilk ekranda firmanın ayaklı punta kaynak makinesi ürettiğini anlasın, makineyi görsün ve teklif istemenin yolunu hemen bulsun.

**Değişmeyecekler**
- Sade HTML, CSS ve JavaScript; yeni framework veya kütüphane yok. Renkler, yazı tipleri ve değişkenler mevcut tasarım sisteminden (bordo, siyah, antrasit, beyaz). Ayrı bir kırmızı eklenmez.
- Çalışan her şey korunur: `FIRMA` nesnesi, ürün verisi (`js/urunler.js`) ve kartlar, mobil menü ve alt çubuk, header, footer, SSS, "hareketi azalt" uyumu, JavaScript kapalıyken okunan içerik.
- Bilgi uydurulmaz. Rakam, müşteri adı, logo, yorum, sertifika, kuruluş yılı, teknik değer yazılmaz. Eksik bilgi `[köşeli parantez]` taslağıyla kalır.
- Yalnızca ayaklı makine. Kurulum iddiası yok. WhatsApp yalnızca sağ alttaki sabit düğmede ve telefondaki alt çubukta (26.12.2026 kararı, Kurallar).
- Ürün görseli yapay zekâyla üretilmez. Kullanıcının gerçek fotoğrafları kullanılır (`img/urun1-aci.webp` … `img/urun4-on.webp`).
- Randevu takvimine dokunulmaz.

**Bölümler ve beklenen sonuç**
1. **Giriş (hero):** Güçlü, kısa bir başlık ve tek cümlelik, somut bir açıklama (ne üretiliyor, kime). Gerçek bir makine fotoğrafı ilk ekranda büyük ve net görünsün. Mevcut SVG punta animasyonu korunabilir, makinenin arkasında ya da yanında ikinci planda kalabilir; kullanıcı kararıyla herkese hareketli ve durdurulabilir. Açık zeminli video ve afiş girişi denendi, kullanıcı beğenmedi: koyu kimlik korunur. Kod yazmadan önce 2 farklı giriş yerleşimini (ASCII taslak veya ekran görüntüsü) kullanıcıya sun.
2. **Teklif çağrısı:** "Ücretsiz Teklif Al" sayfanın açık ara en belirgin düğmesi olsun: girişte, header'da, öne çıkan ürünlerde ve kapanışta. Aynı eylem her yerde aynı adla geçer. İkincil eylemler (Ürünleri İncele, Detaylı Bilgi) çizgili düğme kalır. Düğmeler şu an `iletisim.html#randevu` adresine gider; düğme adının randevuya göre değişip değişmeyeceği kullanıcıya sorulmadı, sormadan değiştirme.
3. **Ürün sunumu:** Kartlar yerine daha etkileyici bir vitrin: büyük ürün fotoğrafı, model adı, 3–4 temel teknik değer (`[değer]` taslaklı), "Detaylı Bilgi" ve "Teklif İste". Örnek yön: bir model büyük, diğerleri yanında; ya da yatay kayan geniş vitrin. Veri yalnızca `js/urunler.js` içinden gelir, `onecikan: true` kuralı korunur. Gölge ve büyük köşe yuvarlatma yok; hover'da ölçülü mikro hareket.
4. **Güven bölümleri:** Mevcut güven şeridi, "Neden Profcu Punta", çalışma süreci ve uygulama alanları gözden geçirilsin. Daha güçlü görsel hiyerarşi, ama yalnızca doğrulanmış bilgi (yerli üretim, servis, yedek parça, firmaya özel üretim, teslimat, eğitim). Gerekirse yeni bölüm: üretimden bir görüntü veya "makineniz nasıl hazırlanır" anlatımı; içerik yoksa taslak.
5. **İstatistik ve referanslar, kolay doldurulacak şekilde:** Rakamlar, referans logoları ve müşteri yorumları HTML'e dağılmasın; `js/main.js` içinde `FIRMA` gibi tek bir veri nesnesinden (örneğin `ISTATISTIKLER`, `REFERANSLAR`) kurulsun. Kullanıcı yalnızca orayı doldursun. Kural: değer boşsa o öğe görünmez, liste tamamen boşsa bölüm kendiliğinden gizlenir. Böylece taslak `[X]` sitede görünmez, bilgi gelince bölüm kendiliğinden çıkar. Referans bölümü şu an kullanıcı kararıyla gizli; bu kural o kararı korur. Sayaç animasyonu ve "hareketi azalt" uyumu korunur.

**Kalite ölçütleri**
- Ana sayfa telefonda bugünkünden kısa ve odaklı olsun (bugün 360 px'te yaklaşık 8900 px). Tekrar eden çağrılar ve zayıf bölümler birleştirilebilir veya çıkarılabilir; çıkarmadan önce kullanıcıya listele.
- Mikro animasyonlar yalnızca opacity ve transform kullanır, "hareketi azalt" açıkken kapanır (giriş animasyonu hariç).
- Görseller WebP, `width`/`height` ve Türkçe `alt` ile; ilk ekrandaki görselde `loading="lazy"` yok, ötekilerde var. Sayfa telefonda hızlı açılsın.
- Metin kontrastı en az 4.5:1, klavye odağı her yerde görünür, tek `h1`, sıralı başlıklar.

**Çalışma sırası**
1. Mevcut `index.html`, `css/style.css` ve `js/main.js`'i oku. `frontend-design` skill'iyle kısa bir plan çıkar: bölüm sırası, her bölümün yerleşimi (ASCII taslak), tipografi ölçeği, sayfanın akılda kalacak tek öğesi. Kullanıcıya göster, onay al.
2. Onaylanan planı uygula. Yeni değerleri `:root` değişkeni olarak ekle; doğrudan renk kodu yazma.
3. Chrome'da 360, 768 ve 1280 px'te, hareket açık ve kapalıyken, JavaScript kapalıyken aç; ekran görüntülerine bak. Taşma, kırık görsel ve konsol hatası olmasın. Diğer dört sayfayı da kontrol et (ortak CSS değişebilir).
4. CLAUDE.md "Tasarım sistemi", "Yapılanlar" ve "Yapılacaklar" bölümlerini güncelle. Kullanıcı "GitHub'a kaydet" demeden push etme; Vercel'de yayına alma.
5. Kullanıcıya rapor: neyi değiştirdin, hangi taslaklar duruyor, nereye hangi bilgi girilince bölümler kendiliğinden dolar.

## Tasarım sistemi

Bütün değerler `css/style.css` başındaki `:root` içinde tanımlı. Bileşenlerde doğrudan renk kodu veya rastgele piksel değeri yazma, değişkeni kullan.

### Renkler

| Değişken | Kod | Kullanım |
|---|---|---|
| `--bordo` | `#7A1F2B` | Ana butonlar, ince çizgiler, punta noktaları, odak çerçevesi |
| `--bordo-koyu` | `#5A1520` | Ana buton hover |
| `--siyah` | `#0E0E0E` | Koyu bölümler, header, footer, metin |
| `--gri-koyu` | `#1C1C1C` | Koyu zemin üstündeki yüzeyler (güven şeridi, mobil bar) |
| `--beyaz` | `#FFFFFF` | Ana zemin, koyu zeminde metin |
| `--gri-acik` | `#F4F4F4` | Açık bölümler, kart görsel zemini |
| `--metin-ikincil` | `#55565A` | Açık zeminde ikincil metin |
| `--metin-koyu-zemin` | `#C4C4C6` | Koyu zeminde paragraf |
| `--metin-bordo-zemin` | `#F1DFE1` | Bordo zeminde paragraf |
| `--cizgi-acik` / `--cizgi-koyu` / `--cizgi-alan` | `#DCDCDE` / `#343436` / `#85868A` | Açık zemin çizgisi / koyu zemin çizgisi / form alanı kenarı |
| `--kivilcim`, `--kivilcim-beyaz`, `--kivilcim-isik` | turuncu, açık sarı, turuncu %55 | Yalnızca hareket ve hover ışığı: punta noktası atılırken bir an parlar, sonra bordoya soğur. Yazıda ve butonda kullanılmaz |
| `--giris-yazi`, `--giris-odak`, `--giris-odak-genis` | `36rem` / `45% 50%` / `100% 50%` | Giriş yazı sütunu genişliği (soldaki karartma buna bağlı) ve görselin `object-position` değeri (1100 px altı / üstü) |
| `--bordo-iz`, `--bordo-parlama`, `--bordo-golge`, `--bordo-punta` | beyaz/siyah, düşük saydamlık | Bordo kapanış bölümünün metal dokusu ve punta dikişi |
| `--foto-karartma`, `-orta`, `-acik` | siyah, %94 / %62 / %30 | Fotoğraflı başlıklarda yazının arkasını koyulaştırır |
| `--header-saydam` | siyah %88 | Kaydırınca incelen header'ın zemini |
| `--bordo-acik` | `#B3283A` | Yalnızca koyu zemindeki küçük vurgular (konum kartı `--konum-vurgu`); takvimde seçili günün geçişindeki ton. Yazıda kullanılmaz. Düz bordo siyah zeminde görünmüyor |
| `--sahne-zemin` | `#11151D` | Punta sahnesi panelinin koyu grafit zemini (kullanıcı isteği). Sahnenin içindeki bakır, çelik, ısı ve kıvılcım renkleri `js/punta-sahne.js` başındaki `RENK` ve `ISI` listelerinde |

- Siyah ve beyaz bölümler dönüşümlü gelir. Bazı koyu bölümler tam siyah yerine koyu gridir (`.bolum.koyu.grafit`: ana sayfada Öne çıkan ürünler, Hakkımızda'da Üretim), arka arkaya gelen koyu yüzeyler ayrışsın diye. Bordo geniş zemin olarak yalnızca kapanış teklif bölümünde (`.bolum.koyu.bordo`) kullanılır.
- Siyah zeminde bordo metin kullanma, okunmaz.
- Metin kontrastı en az 4.5:1.

### Yazı tipleri

- Başlıklar: **Montserrat** 800 (h3 700), satır yüksekliği 1.12, harf aralığı -0.02em, `text-wrap: balance`.
- Metin: **Inter** 400/500/600, satır yüksekliği 1.65.
- İkisi de sitenin içinde (`fonts/`, 25.12.2026'dan beri; önce Google Fonts'tandı): değişken woff2, latin + latin-ext (Türkçe ğ, ş, İ latin-ext'te), `font-display: swap`, `@font-face` `css/style.css` 2. bölümün başında. Lisans SIL OFL 1.1 (`fonts/OFL-*.txt`). Google'a istek gitmez; ilk çizimi bekleten dış dosya kalktı. Font için `<link rel="preload">` kullanma: dosya çift tıklanıp açılınca (`file://`) konsolda CORS hatası verir.
- Ölçek (akışkan, `clamp`): `--baslik-1` 36→80 px (yalnızca ana sayfa girişi, satır yüksekliği 1.04, harf aralığı -0.03em), `--baslik-sayfa` 34→64 px (iç sayfa h1'leri), `--baslik-2` 28→48 px, `--baslik-3` 19→22 px, kapanış başlığı 32→60 px, `--yazi-buyuk` 17→20 px, `--yazi-normal` 16 px, `--yazi-kucuk` 14 px, `--rakam` 36→56 px (güven şeridi), `--baslik-urun` 22→28 px (kartta model adı), `--deger` 17→20 px (teknik değer, Montserrat 700).
- Bölüm başlıklarının imzası `.cizgili`: başlığın üstünde 56×2 px bordo çizgi.
- Teknik değerlerde (kart ve detay değer ızgarası, detay tablosu) rakamlar eşit genişlikte: `font-variant-numeric: tabular-nums`.

### Boşluk ve ölçüler

- Boşluk adımları: `--bosluk-1` 8 px, `-2` 16, `-3` 24, `-4` 32, `-5` 48, `-6` 64.
- Bölüm dikey boşluğu `--bolum`: 64→128 px.
- İçerik genişliği `--genislik` 1200 px; yan kenar `--kenar` 20→40 px. Kapsayıcı sınıf `.kap`.
- Köşe yuvarlatma `--kose` 4 px. Dokunma hedefi `--dokunma` 48 px. Header 72 px, mobil iletişim çubuğu 60 px.
- Kırılma noktaları: 520, 600, 700, 900 (masaüstü menü), 1000 ve 1100 px. Önce mobil yazılır, geniş ekran `min-width` ile eklenir.

### Butonlar

Hepsi `.btn` tabanlı: en az 48 px yükseklik, 4 px köşe, Montserrat 700, 15 px.

| Sınıf | Görünüm | Nerede |
|---|---|---|
| `.btn-ana` | Bordo zemin, beyaz yazı; hover koyu bordo | Asıl eylem: Teklif Al, Teklif İste |
| `.btn-cizgi` | Şeffaf, yazı renginde çerçeve; hover siyah (koyu bölümde beyaz) | İkincil eylem: Ürünleri İncele, Detaylı Bilgi |
| `.btn-beyaz` | Beyaz zemin, bordo yazı; hover siyah | Yalnızca bordo zeminde |
| `.btn-grup` | Butonları mobilde alt alta, 520 px üstünde yan yana dizer | |

Buton metinleri ne olacağını söyler: "Ücretsiz Teklif Al", "Teklif İste", "Detaylı Bilgi". Aynı eylem her yerde aynı adla geçer.

### Hareket

Kural: **bütün hareketler yalnızca `prefers-reduced-motion` kapalıyken oynar** (`css/style.css`, "9. Animasyon", `@media (prefers-reduced-motion: no-preference)`). Ayar açıksa içerik hemen ve tam görünür, hover'da yalnızca renk ve çizgi değişir (yükselme, yakınlaşma yok). JavaScript kapalıysa gizleme kuralları (`.js`) devreye girmez, içerik görünür. Yalnızca opacity, transform/translate ve kısa süreli renk-ışık değişir. Kaydırma ile belirme `translate`, hover `transform` kullanır: ikisi birbirini ezmez. Kullanıcının kendi Windows'unda animasyonlar kapalı; hareketleri görmesi için Ayarlar → Erişim Kolaylığı → Ekran → "Windows'ta animasyonları göster" açık olmalı.

- **Belirme:** `.belir` bölümü bütün olarak 16 px aşağıdan belirir (600 ms). `.belir-grup` içindeki öğeler (kartlar, maddeler, galeri) tek tek, 60 ms arayla belirir. Bütün sayfalarda kullanılır. Sırayı `--i` değişkeni verir; `js/main.js` "Kaydırınca belirme" bloğu dosyanın sonunda, ürün kartları kurulduktan sonra çalışır.
- **Punta atma anı** (`@keyframes punta-at`, SVG için `punta-svg`): nokta beyaz-sarı parlar, büyür, bordoya soğuyarak oturur. Güven şeridinde (dikiş soldan sağa çekilir, noktalar 220 ms arayla), uygulama alanı çizimlerinde (40 nokta tek sıra, 45 ms arayla) ve çalışma sürecinde (her adımın dairesi 450 ms arayla, ardından bir sonraki adıma sac çizilir) kullanılır.
- **Giriş açılışı:** görsel bir kez %4 büyükten yerine oturur (`scale`, 1,6 sn), üst satır belirir, başlığın iki satırı (`h1 > span`) sırayla gelir, ardından açıklama ve butonlar; "Ücretsiz Teklif Al" bir kez ışık halkası verir. 1100 px ve üstünde altta "Aşağı kaydırın" bağlantısı (`.kaydir`), ince çizgide inen punta noktası. Hareketi azalt açıkken hepsi kapalı.
- **Hover:** butonlarda renk (`--gecis` 180 ms, `transition: all` yok). Menüde alt çizgi soldan kayarak gelir. Ürün kartında kenar koyulaşır, üst kenarda bordo çizgi soldan sağa dolar (klavyeyle karta girince de), fotoğraf %4 yakınlaşır; ürünün ikinci fotoğrafı varsa öbür açı yumuşakça görünür (kart yükselmez, gölge yok). "Neden" maddelerinde sol kenarda bordo çizgi uzar, başlık bordo olur, ikondaki punta noktası parlar. Hover kuralları `@media (hover: hover)` içinde, dokunmatik ekranda takılı kalmaz.
- **Header:** 900 px ve üstünde, 24 px kaydırınca 60 px'e incelir, zemini yarı saydam ve bulanık olur, logo küçülür. Akıştaki toplam yükseklik aynı kalır (yükseklik azalırken alt boşluk artar), içerik kaymaz.
- **Sayfa geçişi:** sayfalar arasında içerik yumuşakça değişir (eski sayfa 160 ms'de söner, yeni sayfa 12 px aşağıdan 360 ms'de gelir); header, alt iletişim çubuğu ve WhatsApp düğmesi yerinde kalır. Yalnızca CSS, `@view-transition { navigation: auto; }` (Chrome, Edge, Safari 18.2+; diğerlerinde normal açılır). Hareketi azalt açıkken kapalı. `file://` adresinde çalışmaz, sunucuda çalışır.
- **Mobil menü:** açılınca maddeler 40 ms arayla 12 px aşağıdan gelir, "Teklif Al" en son; kapanınca birlikte söner. Escape kapatır, odak menü düğmesine döner.
- **Galeri:** Hakkımızda görselleri görününce %6 büyükten yerine oturur (`scale`, 1,4 sn).
- **SSS:** cevap kayarak açılır (`::details-content` + `interpolate-size`, Chrome ve Edge'de; diğerlerinde ani açılır), "+" 45 derece dönüp "×" olur.
- Güven şeridindeki rakamlar görününce 1,6 saniyede sayarak artar (yalnızca HTML'deki değer sayıysa).
- **Punta sahnesi** (ana sayfa, "Neden Profcu Punta?" başlığının altında; 26.12.2026 önce SVG, aynı gün kullanıcının isteğiyle `<canvas>`): `js/punta-sahne.js`, saf canvas + JavaScript, 400×260 mantıksal alan, `devicePixelRatio` ile keskin (en çok 2,5). Bakır tutucu ve kesik koni uç (5 duraklı silindirik gradyan #5C2A14 → #C87137 → #FFD1A9 → #8B431E → #3B180A); makine parçaları da bakır (kullanıcı isteği, 26.12.2026: gerçekte bakır): koyu bakır pnömatik piston, flanş ve alt kelepçe (`bakirKoyu`), parlak bakır mil ve hava bağlantısı (`bakirParlak`), bakır üst ve alt kol (`kolUst`/`kolAlt`/`kolYuz`); sabit alt elektrot; yalnızca kaynatılan saclar çelik (gri); üst üste binmiş iki fırçalanmış çelik sac (doku bir kez ekran dışı tuvalde çizilir), bindirme çizgisinde gölge ve kenar parlaması. 3,4 sn'lik döngü: hızlı iniş (kübik), tok temas (sönümlü titreşim), akım 550 ms (`lighter` ile beyaz → sarı → turuncu → kırmızı akkor çekirdek, sahneye turuncu ortam ışığı, 1–1,5 px mikro titreşim, ~46 kıvılcımlık patlama ve sürekli kıvılcım), yumuşak kalkış (sinüs), sac bir adım (52) kayar. Kıvılcımlar yerçekimli, sürtünmeli, sac yüzeyinde bir kez seker, hız vektörü yönünde çizgi olarak çizilir (hareket bulanıklığı), soğudukça sarıdan kırmızıya döner. Çekirdek elektrot kalkınca koyu kırmızıya soğuyup söner, sacta kalıcı iz kalır (koyu merkez, altın ve mavi ısı halkası). Sağ altta Oynat/Durdur (`.sahne-dur`, `aria-pressed`); ekran dışındayken çizim durur. Hareketi azalt açıkken tek durağan kare (elektrot açık, 4 soğuk iz), düğme gizli; JavaScript kapalıyken panel gizli. 1280 px'te yaklaşık 57–58 FPS. Not: ilk karede rAF zaman damgası `performance.now()`'dan küçük olabilir, eksi adım kırpılır (yoksa sac kaynaksız ilerliyordu).
- **Giriş görseli** (ana sayfa girişi, 25.12.2026; önce SVG punta sahnesi, ark kaynağı fotoğrafı ve karanlık atölyede makine denendi): punta kaynağı fotoğrafı, bakır elektrot sacı sıkıştırırken kıvılcım saçılıyor (`img/orijinal/banner-masaustu.png`, 1920×1000, sol tarafı zaten koyu). **1100 px ve üstü:** `img/giris.webp` (1920×1000, 143 KB) bölümün tamamını kaplar (`object-fit: cover`, sağa yaslı), elektrot sağda; solda yazı sütununa bağlı siyahtan saydama geçiş (yazının bittiği yere kadar %94 koyu, sonra 14rem içinde söner), altta hafif koyulaşma (`.giris-foto::after`). **1100 px altı:** yazı ve düğmeler üstte, görsel altta ayrı: `img/giris-k.webp` (900×808, 77 KB, elektrot ortada), en çok 34rem yükseklik, üst kenarı siyaha erir. Düğmeler telefonda sığdığı an yan yana (390 px ve üstü), üst satır 390 px altında 13 px. Üst satır: "Yerli üretim / Satış sonrası servis / Yedek parça", aralarında bordo punta noktası (`.giris-ust`). Kontrast (yazının arkasındaki piksellerin %98'inde / en kötü noktada): başlık 14.5:1 / 8.6:1, paragraf 10.5:1 / 10.2:1.

### Görsel dil

- **Cam takvim** (yalnızca İletişim sayfası, `#randevu`): 21st.dev "Glass Calendar" (Ravi Katiyar) bileşeninin tasarımı, React'siz yeniden yapıldı; kaynak kodu kopyalanmadı (kod giriş gerektiriyor, lisansı belirsiz), görünüm herkese açık önizlemeden ölçüldü. Sitenin genel kuralından iki bilinçli sapma: köşe 24 px (kart) / 8 px (düğme), yarı saydam beyaz metin. Arka plan kıvılcımlı makine fotoğrafı + antrasit katman + bordo ışık; kart `rgb(0 0 0 / .2)` zemin, `blur(24px)`, `rgb(255 255 255 / .1)` kenar, büyük gölge; üstüne gelince %5 büyür. Seçili gün bordo→kırmızı geçiş, seçili saat ve seçili görünüm beyaz hap. Bulanıklığı desteklemeyen tarayıcıda kart koyu ve opak olur. Kontrast en kötü noktada 4.7:1 (yer tutucu yazı), diğer yazılar 8:1 ve üzeri.

- Teknik resim dili: ince siyah çizgi, bordo dolu nokta = punta kaynağı. İkonlar ve çizimler bu kurala uyar.
- Klavye odağı: 3 px bordo çerçeve, koyu zeminde beyaz.
- **Fotoğraflı başlık zemini** (`.sayfa-giris.foto` + `.foto-urunler` / `.foto-hakkimizda`): fotoğraf sağda görünür, sol taraf yazı için `--foto-karartma` ile koyulaşır; telefonda baştan sona koyulaşır ve küçük boy (`-k.webp`, 900 px) yüklenir. Açıklama paragrafı bu başlıklarda beyaz. Alt kenarda sağdan sola sönen ince bordo çizgi. Fotoğraflar ilgi noktası sağa gelsin diye yatay çevrildi. Kontrast en kötü noktada: paragraf 7.4:1, başlık 7.5:1 (%98 pikselde). Yeni bir sayfa için `css/style.css` içine bir `.foto-...` sınıfı eklenir.
- **Bordo kapanış dokusu:** `.bolum.bordo` üstünde fırçalanmış metal izi, sağ üstte ışık, sol altta gölge, sağ altta iki sac kenarı ve punta noktaları. Yalnızca CSS.
- **Ürün fotoğrafları:** beyaz zeminli fotoğraflar `mix-blend-mode: multiply` ile `--studyo` zeminine (açık gri, altta hafif zemin tonu `--studyo-zemin`) kaynaşır, beyaz kare görünmez. Kartta görsel `.kart-gorsel` bağlantısının içindedir (detaya gider; klavyede atlanır, `tabindex="-1"`).
- **Ürün kartı** (`#urun-sablon`, üç sayfada aynı kalıp): kare stüdyo görseli, kategori, büyük model adı, `.degerler` 2×2 teknik değer ızgarası (`kartta: true` olanlar; etiket küçük, değer büyük; ince çizgili), "Detaylı Bilgi" + "Teklif İste". Ürünler sayfasında 640 px üstünde 2 sütun (4 model 2×2), ana sayfa ve benzer ürünlerde 900 px üstünde 3 sütun; 900 px altında bu ikisi yana kayan şerit (`scroll-snap`).
- **Ürün detayı:** büyük stüdyo galerisi (900 px üstünde sabit, 7/5 oranlı iki sütun), birden çok görsel varsa sağ üstte "1 / 2" sayacı, önizlemeler ve parmakla/fareyle kaydırma; `.degerler` ızgarası; doğrulanmış 4 güvence maddesi (Türkiye'de üretim, satış sonrası servis, yedek parça, teslimat, kurulum desteği ve eğitim); teknik tablo açık gri bölümde teknik föy görünümünde (beyaz yüzey, ince satırlar, değer sağda büyük).
- **Metal başlık zemini** (`.sayfa-giris.metal`, şu an hiçbir sayfada kullanılmıyor; Ürünler artık fotoğraflı başlıkta): görsel dosyası olmadan, yalnızca CSS. Siyahtan koyu griye geçiş, çok soluk yatay fırçalanmış metal izi, sağ üst köşede hafif bordo ışık, alt kenarda sağdan sola sönen ince bordo çizgi; 1000 px ve üstünde sağ altta iki sac kenarı ve aralarında punta noktaları. Tonları `:root` içindeki `--metal-iz`, `--metal-parlama`, `--bordo-isik` değişkenleri belirler. Başka bir iç sayfa başlığına da `metal` sınıfı eklenerek kullanılabilir.

## Klasör yapısı

| Yol | Ne işe yarar |
|---|---|
| `index.html` | Ana sayfa |
| `urunler.html` | Ürün listesi. Kartlar `js/urunler.js` verisinden kurulur |
| `urun-detay.html` | Tek şablon ürün sayfası. `?id=model-1` gibi adresle `js/urunler.js` içinden ilgili ürünü yükler |
| `hakkimizda.html` | Hakkımızda: fotoğraflı başlık, firma metni (kullanıcının metni), neler yapıyoruz, 3 görsellik üretim galerisi (kullanıcının makine fotoğraflarından, `img/uretim-*.webp`), misyon ve vizyon (açık gri, iki sütun), kapanış çağrısı |
| `iletisim.html` | Yalnızca cam görünümlü randevu takvimi (`#randevu`): sayfa başlığı fotoğraflı bölümün içinde; aynı yerde tek kart görünür: önce takvim, "Talep oluştur"dan sonra bilgi kartı, gönderimden sonra onay kartı (1000 px ve üstünde başlık solda, kart sağda). Teklif formu ve "Doğrudan ulaşın" listesi kullanıcı kararıyla (25.12.2026) kaldırıldı; iletişim bilgileri footer'da ve mobil çubukta |
| `kvkk.html` | KVKK Aydınlatma Metni (29.12.2026): kullanıcının verdiği metin, değiştirilmeden; başlıkta metal zemin (`.sayfa-giris.metal`), metin `.yasal` (72ch, numaralı h2'ler, `.yasal-kimlik` tanım listesi). Veri sorumlusu "Profcu Punta"; **Unvan `[Ticari unvan]` taslak** (resmî ticari unvan kullanıcıdan). Adres, telefon ve e-posta `FIRMA`'dan (`data-iletisim`), e-posta bağlantılarının konusu "KVKK başvurusu" (`data-konu`). Bütün sayfaların footer alt satırında bağlantısı var |
| `fonts/` | Inter ve Montserrat woff2 (latin, latin-ext) ve OFL lisans metinleri. Hostinge gider |
| `css/style.css` | Tek stil dosyası: 1 Değişkenler, 2 Temel, 3 Yerleşim, 4 Butonlar, 5 Header, 6 Footer ve mobil bar, 7 Bileşenler, 8 Form, 9 Animasyon |
| `js/main.js` | En üstte `FIRMA` nesnesi (telefon, WhatsApp numarası, e-posta, adres, sosyal medya; randevu talepleri `FIRMA.eposta` adresine gelir) ve `WHATSAPP_MESAJI` (WhatsApp'ta hazır gelen metin): bütün sayfalar iletişim bilgisini buradan alır. Ayrıca mobil menü, belirme, sayaçlar, ürün kartları, filtre ve ürün detayı |
| `js/punta-sahne.js` | Yalnızca ana sayfa: "Neden" bölümündeki canvas punta kaynağı animasyonu (tasarım sistemi, Hareket, "Punta sahnesi") |
| `js/konum.js` | Yalnızca İletişim sayfası: konum kartının açılıp kapanması, fareyle eğilmesi (yay hareketi) ve takvimle aynı yüksekliği alması. Kaynağı `konum-karti-birebir/konum.js` |
| `konum-karti-birebir/` | Kullanıcının getirdiği konum kartı kaynağı (HTML, CSS, JS ve talimat). Sitede kullanılmaz; kart iletisim.html, css/style.css 10. bölüm ve js/konum.js içine alındı |
| `css/randevu.css` | Yalnızca İletişim sayfası: randevu takviminin cam tasarımı. Kendi `--cam-*` değişkenleri `.randevu` içinde; sitenin genel değişkenlerini kullanır |
| `js/randevu.js` | Yalnızca İletişim sayfası: takvim (gün, saat, ay, görünüm, klavye) ve randevu talebinin FormSubmit ile gönderimi. En üstte `RANDEVU_SAATLERI` (seçilebilen saatler) ve `RANDEVU_ILERI_AY` (kaç ay ileriye kadar). `FIRMA` nesnesini `js/main.js`'ten okur, bu yüzden ondan sonra yüklenir |
| `js/urunler.js` | Ürün verisi: `URUNLER`, `URUN_KATEGORILERI`, `URUN_OZELLIKLERI`. Ürün eklemek için yalnızca burası düzenlenir. Her ürünün alanları: `id` (adreste görünür, benzersiz), `model`, `kategori`, `onecikan`, `aciklama`, `gorseller` (`{yol, alt}` listesi; boşsa kategori çizimi), `ozellikler`, `avantajlar`. `URUN_OZELLIKLERI` içinde `kartta: true` olanlar kartlarda, hepsi detay tablosunda görünür |
| `img/logo.webp` | Beyaz yazılı logo, yalnızca koyu zeminde |
| `img/urun1-aci.webp` … `img/urun5-aci.webp` | Kullanıcının makine fotoğrafları (8 adet: Model 1 ve 5 tek açı, Model 2–4 yan ve ön). Beyaz kenarları kırpılmış, 1000 px yükseklik, 19–54 KB. Model 5 (29.12.2026): kırmızı gövdeli, uzun kollu, ayak pedallı makine; orijinali `img/orijinal/profcu_ayakli_punta_beyaz_zemin.jpg` |
| `img/baslik-urunler.webp`, `-k.webp` | Ürünler başlık zemini (kıvılcım saçan makine). 1600 px / telefonda 900 px, yatay çevrilmiş |
| `img/baslik-hakkimizda.webp`, `-k.webp` | Hakkımızda başlık zemini (kaynak yapan usta). 1600 px / telefonda 900 px, yatay çevrilmiş |
| `img/orijinal/` | Kullanıcının yüklediği bütün orijinaller (ürün JPG'leri, başlık fotoğrafları, giriş görseli banner-masaustu.png, PNG logo; kullanılmayan orijinaller 25.12.2026'da kullanıcı isteğiyle silindi). Sitede kullanılmaz, GitHub'a ve hostinge gitmez (`.gitignore`), silme. Yeni orijinal buraya konur, WebP'si `img/` içine |
| `img/uretim-makineler.webp`, `-k.webp` | Hakkımızda galerisinin geniş görseli "Ayaklı punta makinelerimiz" (26.12.2026): kullanıcının stüdyo fotoğrafı `img/orijinal/profcu-3-makine.jpg` (3000×3000, beyaz zemin, üç makine). Makineler kırpılmadan beyaz 3:2 tuvale ortalandı, böylece telefonda 16:9 ve bilgisayarda ~1,3 oranlı kesimde de tam görünür. 2400×1600 (192 KB) ve telefon için 1200×800 (70 KB), `srcset` ile seçilir |
| `img/uretim-elektrot.webp`, `-pano.webp` | Hakkımızda galerisinin iki küçük görseli: elektrot ve kumanda panosu, ürün fotoğraflarından kırpıldı (27 / 17 KB) |
| `img/giris.webp`, `img/giris-k.webp` | Ana sayfa giriş görseli (punta kaynağı, elektrot ve kıvılcım): bilgisayar 1920×1000 (143 KB), 1100 px altı elektrot kırpımı 900×808 (77 KB). Orijinali `img/orijinal/banner-masaustu.png` |
| `img/ayakli-punta.svg` | Fotoğrafı olmayan ürünler için teknik çizim (kategori yedek görseli, `js/urunler.js`) |
| `img/favicon.svg` | Sekme simgesi |
| `PROFCU-PUNTA-BRIEF.md` | Proje talimatı. Görsel promptları 8. bölümde |
| `.claude/skills/` | frontend-design, senior-frontend, seo-optimizer |

Ortak parçalar (header, footer, mobil iletişim çubuğu, sabit WhatsApp butonu) altı sayfada (beş ana sayfa ve `kvkk.html`) aynı HTML'dir. Birini değiştirirsen altısında da değiştir. Footer alt satırı: telif yazısı ve "KVKK Aydınlatma Metni" bağlantısı (`.footer-alt`, flex).

## Yapılanlar

### Ana sayfa (tamamlandı)

1. **Giriş:** üst satır "Yerli üretim · Satış sonrası servis · Yedek parça", başlık "Parçanıza Göre Üretilen / Punta Kaynak Makineleri" (iki satır, 80 px), açıklama "Kol boyu, elektrot ve bağlama düzenini kaynatacağınız parçaya göre belirliyoruz.", "Ücretsiz Teklif Al" ve "Ürünleri İncele" (56 px yükseklik). Arkada punta kaynağı fotoğrafı (elektrot ve kıvılcım) (tasarım sistemi, Hareket, "Giriş görseli"). Bilgisayarda ekran boyu, altta "Aşağı kaydırın".
2. **Güven şeridi:** 4 rakam bir punta dikişi boyunca dizili: üstte iki ince sac çizgisi, her rakamın başında bordo punta noktası; görününce dikiş çekilir, noktalar sırayla atılır, rakamlar sayarak artar. Rakamlar kullanıcının verdiği bilgi (26.12.2026): "10 yıllık tecrübe", "1.000+ makine teslim edildi", "100+ firma", "81 il: Türkiye geneli sevkiyat, yurt dışına ihracata uygun". Rakam `index.html` içinde `data-sayac` alanında; değiştirmek için yalnızca rakam yazılır.
3. **Neden Profcu Punta:** başlığın altında punta sahnesi animasyonu (tasarım sistemi, Hareket). 6 madde, her birinde SVG ikon: yerli üretim, satış sonrası servis, yedek parça garantisi, firmaya özel üretim, hızlı teslimat, eğitim desteği. 900 px ve üstünde başlık solda sabit (sticky), maddeler sağda ince çizgilerle alt alta; hover'da sol bordo çizgi ve parlayan punta noktası.
4. **Öne çıkan ürünler:** Koyu gri zemin. `js/urunler.js` içinde `onecikan: true` olan ilk 3 ürün (şu an Model 1, 3, 4). Yeni kart tasarımı (tasarım sistemi, Görsel dil); telefonda yana kayan şerit. Her kartta "Detaylı Bilgi" ve "Teklif İste" (25.12.2026'ya kadar ana sayfa kartlarında yalnızca "Detaylı Bilgi" vardı).
5. **Uygulama alanları:** Otomotiv yan sanayi, beyaz eşya, metal mobilya, tel ve hasır, çelik konstrüksiyon. Punta noktaları işaretli çizimlerle; görününce noktalar tek tek, kıvılcım gibi parlayarak atılır.
6. **Çalışma süreci:** İhtiyaç analizi → Teklif → Üretim → Teslimat ve eğitim. Adımlar kaynak çekirdeği gibi bağlı; görününce daireler sırayla kaynaklanır, aralarına sac çizilir.
7. **Referanslar ve müşteri yorumları:** `[Müşteri logosu]`, `[Müşteri yorumu]`, `[Müşteri adı]` taslakları. **Gizli** (`hidden`, 26.12.2026 kullanıcı kararı): gerçek logo ve yorumlar gelince `hidden` silinip doldurulur.
8. **Sıkça sorulan sorular:** 6 soru (6.: "Teslimattan sonra nasıl destek veriyorsunuz?", kurulum desteği, 25.12.2026), `<details>` akordeon; kayarak açılır, "+" "×" olur.
9. **Kapanış:** Bordo zemin üstünde metal dokusu ve punta dikişi, büyük başlık "Projeniz için teklif alın", teklif butonu ve telefon.

Ayrıca: header, footer, mobil iletişim çubuğu (Ara, WhatsApp, Teklif Al) ve 900 px ve üstünde sağ altta sabit bordo WhatsApp butonu (`.whatsapp-btn`, aria-label "WhatsApp'tan yazın"). İkisi de `https://wa.me/905355205163` adresini yeni sekmede açar, mesaj kutusunda "Merhaba, punta kaynak makineleri hakkında bilgi almak istiyorum." hazır gelir; ürün detayında sonuna "İlgilendiğim model: ..." eklenir. Footer'daki e-posta bağlantısı "Punta kaynak makineleri hakkında" konusuyla açılır.

### Diğer

- **Ürünler sayfası:** 5 ürün, hepsi kullanıcının gerçek fotoğraflarıyla (Model 1 ve 5 tek fotoğraf, Model 2–4 iki açı; Model 4 beş elektrot kafalı çerçeve gövdeli makine; Model 5 kırmızı gövdeli, ayak pedallı makine, 29.12.2026, `onecikan: false`). Fotoğrafı olmayan Model 6 `js/urunler.js` içinde yorum satırında, silinmedi. Yalnızca ayaklı kategori. Kartlar sırayla belirir. Filtre butonları tek kategori varken gizli, ikinci kategori eklenince kendiliğinden çıkar. Seçili filtre adreste kalır (`?kategori=`). "Teklif İste" formu model adıyla açar (`iletisim.html?urun=...`). Model adları `[Model 1]`–`[Model 4]`, teknik değerler `[değer]`. Her kartta "Detaylı Bilgi" ve "Teklif İste" var.
- **Ürünler sayfası başlığı:** Kullanıcının yüklediği kıvılcımlı makine fotoğrafıyla fotoğraflı başlık (tasarım sistemi, Görsel dil). Önceki CSS metal zemin yerine.
- **Hakkımızda:** Kaynak yapan usta fotoğrafıyla fotoğraflı başlık; "Firmamız" (kullanıcının 3 paragraflık metni, 25.12.2026; ilk paragraf büyük ve koyu, `.giris-paragraf`) yanında "Üretim / Teslimat ve eğitim / Servis ve yedek parça" listesi (sitede zaten yazan bilgilerle); koyu gri "Üretim" bölümünde 1 geniş + 2 küçük görsellik galeri, görseller gelene kadar `[... görseli eklenecek]` taslağı; açık gri "Misyonumuz / Vizyonumuz" bölümü (`.misyon-vizyon`, 900 px üstünde ince çizgiyle ayrılmış iki sütun); bordo kapanış çağrısı. Metinde iki düzeltme: "Profcupunta" → "Profcu Punta"; "Doğru makine seçiminden kuruluma" → "kurulum aşamasındaki desteğe" (kurulumu firma yapmaz, destek olur).
- **Ürün kartları ve detay sayfası yeniden tasarlandı (25.12.2026):** büyük stüdyo görselli kartlar, 2×2 değer ızgarası, ikinci açı hover'da, ürünler sayfası 2 sütun, telefonda yana kayan öne çıkan/benzer ürünler; detayda büyük galeri, sayaç ve kaydırma, güvence maddeleri, teknik föy tablosu (ayrıntı: tasarım sistemi, Görsel dil). Hakkımızda galerisi taslak yerine kullanıcının makine fotoğraflarıyla doldu; "Teklif Al" düğmesi "Ücretsiz Teklif Al" oldu. Orijinal fotoğraflar `img/orijinal/` klasörüne taşındı. Beş sayfa 360/768/1280 px, hareket açık/kapalı ve JavaScript kapalı kontrol edildi.
- **Ürün detay sayfası (`urun-detay.html`):** Tek şablon, `?id=` ile ürünü yükler. Görsel galerisi (büyük görsel, birden çok görsel varsa küçük önizlemeler), öne çıkan 4 değer, teknik özellikler tablosu, avantajlar listesi, model adı dolu gelen "Bu ürün için teklif al" formu, konusu model adıyla dolu "Sorunuz mu var? E-posta gönderin" bağlantısı ve altta 3 benzer ürün (önce aynı kategori). Sayfa başlığı ve açıklaması ürüne göre değişir. Geçersiz veya boş `id` için "Ürün bulunamadı" ekranı; JavaScript kapalıysa ürünler sayfasına yönlendiren yedek metin.
- **Randevu takvimi (25.12.2026):** İletişim sayfasında teklif formunun altında koyu, fotoğraflı bir bölüm. Takvim kartı: Haftalık (ayın günleri yatay kayar, seçili gün ortaya gelir) ve Aylık (pazartesiyle başlayan 7 sütunlu tablo) görünüm, ay okları (geçmiş aya gidilmez, en çok 6 ay ileri), "Bugüne dön" düğmesi, 09:00–17:00 saatleri, "Not ekle…" ve "Talep oluştur" (bilgilere geçer). Geçmiş günler ve bugünün geçen saatleri seçilemez; bugünün saati kalmadıysa yarın seçili gelir. Klavye: oklar gün/saat değiştirir (yukarı/aşağı bir hafta), Home/End, ayın sonundan sonraki aya geçer. Bilgi kartı: seçilen zamanın özeti, görüşme türü (Telefon / Görüntülü / Yüz yüze), ad, soyad, telefon (en az 10 rakam), e-posta (zorunlu), firma (isteğe bağlı). Hatalar alanın altında Türkçe; düzeltildiği an silinir. Gönderim teklif formuyla aynı FormSubmit adresine (`FIRMA.eposta`); konu "Randevu talebi: 01.01.2027 09:00, Telefon görüşmesi (Ad Soyad)"; `_autoresponse` ile müşteriye "talebiniz alındı, kesin randevu değildir" e-postası gider. Ekranda ve e-postada hiçbir yerde kesin randevu denmez. **Randevular hiçbir yere kaydedilmez:** dolu saat bilinmez, aynı saate iki talep gelebilir. JavaScript kapalıysa takvim yerine "telefonla arayın" notu çıkar. Testler sahte FormSubmit yanıtlarıyla yapıldı (başarılı, hata, e-posta tanımsız, Türkçe karakterler); teklif formunun gönderimi değişmedi.
- **İletişim sayfası sadeleşti (25.12.2026, kullanıcı kararı):** Üstteki teklif formu ve "Doğrudan ulaşın" listesi kaldırıldı, yalnızca randevu takvimi ve bilgi kartı kaldı. Sayfa başlığı (h1 "İletişim ve teklif") randevu bölümünün içine alındı. Bütün sayfalardaki "Teklif Al", "Ücretsiz Teklif Al" ve "Teklif İste" bağlantıları `iletisim.html#randevu` adresine gider. Ürün kartlarındaki "Teklif İste" model adını `?urun=` ile getirir: İletişim sayfasında formun üstünde "Teklif istenen ürün: ..." satırı ve "Kaldır" düğmesi (ürünü talepten ve adresten çıkarır, odak sayfa başlığına gider), bilgi kartında aynı satır; e-postada "Teklif istenen ürün" satırı ve konuda yer alır. Adresten gelen ad yalnızca `textContent` ile yazılır. Görüşme notunun ipucu: "Sac cinsi, kalınlığı, parça ölçüsü ve günlük adet" (26.12.2026).
- **Konum kartı (26.12.2026, kullanıcının `konum-karti-birebir/CLAUDE-CODE-KOMUTU.txt` talimatı, aynı gün düzeltildi):** İletişim sayfasında. 1000 px ve üstünde başlık üstte, altında takvim (solda) ve konum kartı (sağda) eşit iki sütun; kart takvimin yüksekliğini alır (`--lm-yukseklik`, `js/konum.js` ResizeObserver ile ölçer; bilgi adımında son ölçü kalır). 1000 px altında takvimin altında, takvimle aynı genişlikte, 280 px yükseklik. Kart görünür olunca çizim harita bir kez kendiliğinden açılır, fareyle hafifçe eğilir; altında "Google Haritalar'da görmek için tıklayın". **Google haritası (26.12.2026, kullanıcı isteği):** karta tıklayınca (Enter/boşluk) kartın içine `data-koordinat` noktasında gerçek Google haritası yüklenir (`maps.google.com/maps?q=enlem,boylam&hl=tr&z=16&output=embed`, API anahtarı gerekmez); sol üstte adres (`FIRMA.adres`) ve "Yol tarifi al" bağlantısı (`google.com/maps/dir/?api=1&destination=...`, telefonda Haritalar uygulamasını açar). Google'a istek yalnızca tıklanınca gider (sayfa hızı ve gizlilik); harita açılınca eğilme durur. Gömülü harita açık renkli, koyu tema anahtarsız mümkün değil. Konum değişirse yalnızca `data-koordinat` (ve `FIRMA.adres`) değişir. Kaynaktaki yeşiller kullanıcı isteğiyle bordo oldu: ikon, harita iğnesi ve ışıkları `--konum-vurgu` (#B3283A, takvimde seçili günün bordo-kırmızısı; düz bordo koyu haritada görünmüyor), alt çizgi bordodan söner, klavye odağı beyaz. Diğer tasarım (koyu yüzey, çizgiler, binalar, yazı ölçüleri) kaynaktaki gibi. `data-konum`: "İstanbul Başakşehir ikitelli OSB Saraçlar sanayi sitesi 3.blok no8", `data-koordinat`: "41.08574786760012° N, 28.786127110572163° E" (kullanıcının yazdığı gibi). Uyarlamalar: "Live" rozeti kullanıcı isteğiyle kaldırıldı (29.12.2026), "Click to expand" → "Açmak için tıklayın", başlık h2; kaynaktaki genişlik/yükseklik yayı kaldırıldı. Stil `css/style.css` 10. bölüm (yerleşim kuralı `.randevu .randevu-duzen`, çünkü randevu.css sonra yüklenir), hareket `js/konum.js`. 1440/1000/820/390 px ve hareketi azalt ile denendi.
- **Randevu iki adımlı (26.12.2026, kullanıcı isteği: "iletişim sayfasındaki fazlalığı kaldırmak"):** Sayfada önce yalnızca takvim kartı görünür. "Talep oluştur" gün ve saat seçildiyse takvimi gizler, aynı yerde bilgi kartını açar (başlık "İletişim bilgileriniz", seçilen zaman ve makine özeti, yanında "Değiştir"); seçilmediyse uyarı takvim kartının içinde çıkar. "Değiştir" takvime döner, yazılanlar ve seçim korunur. Gönderim başarılı olunca onay kartı ("Talebiniz bize ulaştı", kesin randevu değildir notu, "Yeni talep oluşturun"); hata mesajı bilgi kartında kalır. Gönderimde saat geçmişse takvime dönülür. Geçişte odak yeni kartın başlığına gider, kartın üstü ekran dışındaysa sayfa oraya kayar; kart 320 ms belirir (hareketi azalt açıkken yok). 1000 px ve üstünde başlık solda, kart sağda (30rem). Kod: `adimaGec()` (`js/randevu.js`), `.randevu-tamam`, `.randevu-degistir` (`css/randevu.css`). 360/768/1280 px, hareketi azalt, klavye, JavaScript kapalı ve sahte FormSubmit yanıtıyla gönderim Chrome'da denendi; taşma ve konsol hatası yok. Takvimin tasarımı değişmedi.
- **Teklif formu kaldırıldı (26.12.2026, kullanıcı isteği):** Ürün detayındaki ayrı teklif formu (`#teklif`) ve bölümü, kodu (`js/main.js`) ve stili (`css/style.css` 8. bölüm) silindi. Bütün talepler İletişim sayfasındaki randevu üzerinden FormSubmit ile `FIRMA.eposta` adresine gelir. "Bu ürün için teklif al" düğmesi, kartlardaki "Teklif İste" gibi `teklifAdresi()` ile `iletisim.html?urun=MODEL#randevu` adresine gider; sayfada boşta kalan `#teklif` bağlantısı yok. **İlk gönderimde FormSubmit, FIRMA.eposta adresine bir onay e-postası yollar; "Activate Form" bağlantısına bir kez tıklanmadan talepler ulaşmaz.** FormSubmit gönderileri 30 gün saklar.
- **WhatsApp geri geldi (26.12.2026, kullanıcı isteği):** sabit düğme ve alt çubuktaki "E-posta" yerine WhatsApp (yukarıda, Ana sayfa "Ayrıca"). Renk sitenin bordosu, ayrı yeşil eklenmedi. Numara `FIRMA.whatsapp`; JavaScript kapalıyken de çalışsın diye beş sayfanın HTML'inde de yazılı (`wa.me/905355205163?text=...`). 1440 ve 390 px, hareket açık/kapalı, JavaScript kapalı, sahte FormSubmit yanıtı ve HTML içeren ürün adıyla Chrome'da denendi; taşma ve konsol hatası yok.
- **Yalnızca ayaklı makine:** Askılı, seyyar ve özel makine anlatan her yer kaldırıldı veya yeniden yazıldı (ana sayfa başlığı ve açıklaması, ürün kartları, SSS'deki 2 soru, dört sayfanın footer cümlesi, Hakkımızda girişi, Ürünler sayfası).
- **Görseller:** Logo ve makine fotoğrafı WebP'ye çevrildi. Görsel promptları yazıldı (brief 8. bölüm); fal.ai bakiyesi bittiği için üretilemedi. 25.12.2026: kullanıcının 7 ürün ve 2 atmosfer fotoğrafı WebP'ye çevrilip yerleştirildi. Hakkımızda atölye görselleri için 3 prompt yazıldı (brief 8. bölüm); fal.ai hâlâ "Exhausted balance" verdiği için üretilemedi.
- **Tasarım güncellemesi (25.12.2026):** Kullanıcının onayladığı 15 öneri uygulandı: büyük giriş başlığı ve açılış sırası, güven şeridi dikişi, Neden bölümünün yeni düzeni, kart hover, uygulama alanlarında punta atma, süreç çizgisi, bordo kapanış dokusu, SSS açılışı, yazı ölçeği, hizalı rakamlar, kıvılcım vurgusu, koyu gri bölümler, bütün sayfalarda sıralı belirme, menü alt çizgisi ve incelen header. Ayrıntılar tasarım sistemi, Hareket ve Görsel dil başlıklarında.
- **Hareket, performans, SEO (25.12.2026):** sayfa geçişi (View Transitions), mobil menü sıralı açılışı, galeri yerine oturma; yazı tipleri siteye alındı (Google Fonts kalktı); Ürünler, Hakkımızda, İletişim başlık fotoğrafları `preload` ile erken iner (telefonda küçük boy); JavaScript'in doldurduğu alanlar yüklenirken ekran boyu yer tutar (`data-kuruldu`, `:has`), düzen kayması kalktı; beş sayfaya Open Graph etiketleri, Hakkımızda açıklaması uzatıldı; boş sosyal medya simgeleri "hesap eklenecek" diye okunur (`role="img"`), adres girilince bağlantıya döner.
- Beş sayfa 360, 768 ve 1280 px genişlikte Chrome'da kontrol edildi (son kontrol 25.12.2026, hareket açık ve kapalı, JavaScript kapalı): taşma, kırık görsel ve konsol hatası yok; header incelince içerik kaymıyor; hareketi azalt açıkken gizli kalan öğe yok.

### Proje düzeni

- `CLAUDE.md` oluşturuldu; brief `@PROFCU-PUNTA-BRIEF.md` ile içe aktarılıyor.
- Brief'e iki ekleme yapıldı: 1. bölüme "Kurulu skill'ler" tablosu, 8. bölüme Nano Banana 2 prompt kuralları ve 7 görselin promptu.
- fal.ai API anahtarı Windows kullanıcı ortam değişkeni `FAL_KEY` olarak kaydedildi, proje dosyalarında yok.
- **GitHub (25.12.2026):** Proje `https://github.com/mucahitefeuguuz-beep/Profpuntaweb` deposunun `main` dalına yüklendi. Depo herkese açık. `.gitignore` şunları dışarıda bırakır: `.claude/`, orijinal PNG'ler ve JPG'ler (`img/*.jpg`), brief'in `.txt` kopyası. Commit kimliği yalnızca bu depoda ayarlı: kullanıcı adı ve GitHub no-reply e-postası (kişisel e-posta kullanılmaz). Kullanıcı "GitHub'a kaydet" dediğinde commit atıp `git push` yap; istemeden push etme. Push etmeden önce dosyalarda anahtar veya şifre olmadığını kontrol et.

## Yapılacaklar

**Son durum (26.12.2026):** İletişim sayfası yenilendi ve yayında: randevu iki adımlı (önce takvim, sonra bilgiler, sonra onay); takvimin yanında konum kartı ve tıklanınca açılan Google haritası. Firma telefonu (0535 520 51 63), e-postası (info@profcupunta.com) ve adresi (İkitelli OSB Saraçlar Sanayi Sitesi 3. Blok No: 8, Başakşehir / İstanbul) beş sayfada. Sıradaki: canlı siteden ilk deneme talebi ve FormSubmit "Activate Form" onayı (info@profcupunta.com kutusuna gelir; tıklanmadan talepler ulaşmaz), sonra gelen e-postanın Türkçe karakterleri. Güven şeridi rakamları da girildi. Ana sayfada bakır renkli canvas punta sahnesi; Hakkımızda galerisinin geniş görseli kullanıcının yüksek çözünürlüklü üç makine fotoğrafı (commit 1f2c154, yayında). Ürün detayındaki PDF katalog düğmesi ve taslağı kullanıcı isteğiyle kaldırıldı (26.12.2026); `katalog` alanı da veriden silindi. Ürün detayındaki teklif formu kaldırıldı, "Bu ürün için teklif al" randevuya model adıyla gider; sabit düğme ve alt çubuk WhatsApp oldu. Bekleyen bilgiler: model adları ve teknik değerler, sosyal medya, alan adı.

**Önceki oturum (25.12.2026 sonu):** Tasarım güncellemesi bitti ve GitHub'a yüklendi. Kararlar: referanslar gizli; WhatsApp yok, teklif formu FormSubmit ile e-postayla gelir; Hakkımızda atölye görselleri yapay zekâyla üretilecek. Bekleyenler: (1) fal.ai şimdilik bekliyor (kullanıcı kararı, 25.12.2026); bakiye yüklenince brief 8. bölümdeki 3 Hakkımızda promptu ile `img/atolye.webp`, `img/elektrot-isciligi.webp`, `img/kumanda-panosu.webp` üret, galeriye "Temsili görsel" notuyla yerleştir; (2) telefon ve e-posta girildi (26.12.2026), FormSubmit deneme gönderimi ve "Activate Form" onayı bekliyor; (3) Model 1–4'ün gerçek adları ve teknik değerleri. Model 4'ün "Ayaklı punta makinesi" kategorisinde kalması kullanıcı tarafından onaylandı (25.12.2026). Kullanıcı başlık fotoğraflarının kullanım iznini kendisi kontrol edecek.

- [ ] **Yayından önce (kullanıcı kararı, 26.12.2026: "bunların hepsi siteyi yayına almadan önce eklenecek"):** Site şimdilik profpunta.vercel.app adresinde deneme olarak duruyor. Alan adıyla yayına almadan önce şunların hepsi tamamlanır; kullanıcı bilgileri getirince sırayla yap ve yayın öncesinde bu listeyi kullanıcıya hatırlat:
  1. FormSubmit deneme talebi ve "Activate Form" onayı (info@profcupunta.com). Onaylanmadan randevu talepleri ulaşmaz.
     **Engel (29.12.2026 denetimi):** `profcupunta.com` alan adı kayıtlı değil (Google ve Cloudflare DNS: NXDOMAIN, MX kaydı yok). Bu yüzden info@profcupunta.com e-posta alamaz: randevu talepleri, FormSubmit onay e-postası ve footer'daki e-posta bağlantısı çalışmaz. Önce alan adı alınıp e-posta kurulmalı ya da çalışan başka bir adres `FIRMA.eposta` ve beş sayfanın HTML'ine yazılmalı; sonra deneme gönderimi.
  1b. 29.12.2026 canlı denetimden kalanlar: Türkçe markalı `404.html` (şu an Vercel'in İngilizce sayfası); ana sayfa ve ürün detayında mobil Lighthouse performansı 74 (TBT 0,8–1,1 sn, çoğu "Style & Layout"; diğer üç sayfa 95–97); `apple-touch-icon`; `vercel.json` ile görsel ve yazı tiplerine uzun önbellek; konum kartının `aria-label`'ı görünen yazıyı içermiyor. Erişilebilirlik, en iyi uygulamalar ve SEO beş sayfada 100; kırık bağlantı, konsol hatası ve taşma yok.
  2. KVKK aydınlatma metni: **sayfa yapıldı (29.12.2026, `kvkk.html`, kullanıcının metni)**. Kalanlar: `[Ticari unvan]`; metin kullanıcıya hukukçuya kontrol ettirmesi için hatırlatıldı (FormSubmit ve Vercel yurt dışında: KVKK 9. madde yurt dışına aktarım metinde yok; 11. maddedeki hakların bir kısmı listede yok); randevu bilgi kartında gönder düğmesinin altındaki nota "Bilgileriniz KVKK Aydınlatma Metni kapsamında işlenir." eklendi (bağlantı yeni sekmede açılır, forma yazılanlar kaybolmaz; 29.12.2026 kullanıcı onayı). Metin uydurulmaz.
  3. Alan adı (büyük olasılıkla profcupunta.com, kullanıcıya doğrulat) Vercel'e bağlanır; ardından `og:url`, 1200×630 `og:image`, `canonical`, `sitemap.xml`, `robots.txt`, `Organization` yapısal verisi.
  4. Sosyal medya adresleri `FIRMA.sosyal` içine; hesap yoksa simgeleri kaldırma kararı kullanıcıdan. LinkedIn girildi (29.12.2026, kullanıcının kişisel profili: linkedin.com/in/cahit-u%C4%9Fuz-0054b9459); Instagram girildi (29.12.2026, instagram.com/profcupunta); YouTube bekliyor.
  5. Referans logoları ve müşteri yorumları gelince gizli bölüm açılır.
  6. Model 1–4'ün gerçek adları ve teknik değerleri (`js/urunler.js`).
  7. İsteğe bağlı: gerçek atölye fotoğrafları (Hakkımızda), teslim süresi ve garanti koşulları (SSS), başlık fotoğraflarının kullanım izni (kullanıcı kontrol edecek), canlı sitede Lighthouse ölçümü.
- [x] **Ana sayfa girişi (25.12.2026):** kullanıcının `banner-masaustu` punta kaynağı fotoğrafıyla yapıldı (önceki karanlık atölye makine görseli ve SVG sahnesi kaldırıldı; orijinalleri `img/orijinal/`). Başlık, üst satır ve açıklama kullanıcının metni. Fotoğrafın kullanım iznini kullanıcı kontrol edecek. `[X]` rakam şeridi görünür kalır (kullanıcı kararı), sonra doldurulacak.
- [x] **Kullanılmayan görseller silindi (25.12.2026, kullanıcı isteği):** `img/hero.webp`, `ayakli-punta.webp`, `askili-punta.svg`, `ozel-punta.svg`, `punta-kesit.svg`, `indir.jfif`, `urun2-aci.jpg`. İlk beşi git geçmişinde duruyor; askılı kategori eklenirse `askili-punta.svg` oradan geri alınabilir. `img/orijinal/` kurala göre korunur.
- [ ] **Görseller:** Hakkımızda galerisi şimdilik ürün fotoğraflarından; gerçek atölye fotoğrafı gelince ya da fal.ai ile 3 atölye görseli (yukarıda) üretilince değiştirilebilir. 5 uygulama alanı görseli: fal.ai bakiyesi yüklenince Nano Banana 2 ile ya da kullanıcı Gemini'de üretip `img/` klasörüne koyunca yerleştir. Ana sayfa girişi kullanıcının fotoğrafıyla. Ürünler ve Hakkımızda başlıkları kullanıcının fotoğraflarıyla yapıldı. İletişim başlığı düz siyah.
- [ ] **Kalan sayfalar:** İletişim sayfasına adres gelince harita bağlantısı.
- [ ] **Randevu:** Gerçek rezervasyon için (dolu saatleri göstermek, çakışmayı önlemek) bir kayıt yeri gerekir; şu an yalnızca e-posta talebi. Kullanıcı isterse seçenekler: Cal.com veya Google Takvim randevu sayfası (sunucusuz, en kolay), ya da Vercel Function + veritabanı ile kendi sistemi. Deneme gönderiminde `_autoresponse` e-postasının müşteriye geldiğini de kontrol et; FormSubmit randevu formu için ayrıca onay isteyebilir.
- [x] **İletişim bilgileri (26.12.2026, kullanıcının verdiği):** telefon `0535 520 51 63`, e-posta `info@profcupunta.com`. `FIRMA` içine yazıldı; JavaScript kapalıyken de görünsün diye beş sayfanın HTML'inde de yazılı (footer, kapanış telefonu, alt çubuk ve sabit düğmede WhatsApp, SSS ve ürünler bağlantıları, İletişim noscript notu). Numara değişirse `FIRMA` ile birlikte HTML'deki `tel:+905355205163`, `wa.me/905355205163` ve `info@profcupunta.com` geçen yerler de değişir. Adres (26.12.2026, kullanıcının verdiği): "İkitelli OSB Saraçlar Sanayi Sitesi 3. Blok No: 8, Başakşehir / İstanbul", `FIRMA.adres` ve beş sayfanın footer'ı.
- [ ] **Randevu talebi e-postası:** E-posta adresi girildi (`info@profcupunta.com`). Kullanıcıyla birlikte bir deneme gönderimi yap, FormSubmit onay e-postasındaki "Activate Form" bağlantısına kullanıcı tıklasın, sonra gelen e-postanın içeriğini ve Türkçe karakterleri kontrol et. KVKK aydınlatma metni gerekip gerekmediğini kullanıcıya hatırlat.
- [ ] **SEO:** Başlıklar, açıklamalar ve temel Open Graph etiketleri (tür, site adı, dil, başlık, açıklama) beş sayfada var (25.12.2026). Alan adı gelince: `og:url`, `og:image` (tam adresle, 1200×630 paylaşım görseli; `twitter:card` o zaman `summary_large_image` olur), `Organization` yapısal verisi, `sitemap.xml`, `robots.txt`, `canonical` (alan adı gerekir).
- [ ] **Son kontrol:** Brief 12. bölümdeki liste. Lighthouse mobilde dört başlıkta 90 ve üzeri.
  - Lighthouse 12, mobil, yerel sunucu (`python -m http.server`, sıkıştırma ve önbellek yok, bu yüzden gerçek hostingden kötü), 25.12.2026 son ölçüm: performans ana sayfa 81 (punta kaynağı fotoğrafıyla; SVG sahnesiyle 71), ürünler 83, ürün detay 87, hakkımızda 87, iletişim 86; erişilebilirlik beş sayfada 100 (sosyal simge düzeltmesinden sonra), en iyi uygulamalar 100, SEO 100; CLS 0–0,02. Başlangıç: performans 52–80, CLS 0,3–0,9.
  - Ana sayfa (punta kaynağı fotoğrafıyla, 25.12.2026): performans 81, TBT 0 ms, CLS 0,03, LCP 4,2 sn (LCP giriş görseli; gecikmenin çoğu yerel sunucuda sıkıştırılmamış CSS ve yazı tiplerinin ilk çizimi bekletmesi).
  - Gerçek ölçüm Vercel'de yapılmalı (sıkıştırma ve önbellek orada var).
- [x] **Yayın (25.12.2026, kullanıcı isteği):** commit `fda56b3` GitHub'a gönderildi ve Vercel'de üretime alındı (https://profpunta.vercel.app). Vercel projesi `efe-abd6/profpunta` GitHub'a otomatik bağlı **değil**: push yeni yayın başlatmaz. Yayın bu klasörden `vercel deploy --prod --yes` ile yapılır (klasör `vercel link` ile bağlı, `.vercel/` gitignore'da). `.vercelignore` yalnızca site dosyalarını gönderir: `.claude/`, `img/orijinal/`, md ve txt (font lisansları hariç), `.env*` gitmez; canlıda 404 verdikleri kontrol edildi. `vercel link` bir `.env.local` (Vercel OIDC anahtarı) açar: proje kuralı gereği silindi, yeniden açılırsa sil. Kullanıcı istemeden push ve yayın yok.
- [ ] **Yayınlama:** Site bitince (taslak alanlar dolunca) GitHub Pages veya başka bir hostingle yayına aç. Kullanıcı istemeden yayına açma. Hostinge yalnızca site dosyaları gider (`*.html`, `css/`, `js/`, `fonts/`, `img/` içindeki `.webp` ve `.svg`); md dosyaları, `.claude/` ve `img/orijinal/` gitmez (video klasörü 25.12.2026 kullanıcı isteğiyle silindi).

### Kullanıcıdan beklenen bilgiler

Gerçek model adları ve teknik değerler; müşteri logoları ve yorumları; ürün ve atölye fotoğrafları; sosyal medya adresleri; alan adı; teslim süresi ve garanti koşulları.

## Kurallar

- Site dili Türkçe, `lang="tr"`. Türkçe karakterleri her yazı tipinde ve ağırlıkta kontrol et.
- Bilgi uydurma: referans, müşteri adı, yorum, sertifika, rakam, teknik değer, süre veya fiyat yazma. Eksik bilgiyi `[köşeli parantez]` içinde açıkça görünen bir taslakla bırak.
- Firma şu an yalnızca **ayaklı** punta makinesi üretiyor. Askılı, seyyar veya özel üretim makine sunulduğunu yazma.
- **WhatsApp yalnızca iki yerde:** sağ alttaki sabit düğme ve telefondaki alt çubuk (26.12.2026 kullanıcı isteği; aynı gün önceki "WhatsApp yok" kararını değiştirdi). Talepler yine randevu formuyla e-postaya gelir; formu WhatsApp mesajına çevirme, girişe WhatsApp düğmesi koyma. Başka yere eklemek için kullanıcıya sor.
- Kurulumu firmanın yaptığını yazma. "Kurulum aşamasında destek oluyoruz" yazılabilir (kullanıcı kararı, 25.12.2026). Teslimat, eğitim ve satış sonrası servis de yazılabilir.
- Ürün görselini yapay zekâyla üretme; gerçek fotoğraf veya teknik çizim kullan. Yapay zekâ atmosfer ve uygulama alanı görselleri için kullanılır. **İstisna (25.12.2026 kullanıcı kararı):** Hakkımızda'daki atölye ve üretim görselleri yapay zekâyla üretilir. Bu görsellerde insan yüzü ve firmanın ürünü sanılabilecek bitmiş makine olmaz (yalnızca bakır parçalar, pano, atölye ortamı); galeride köşelerine "Temsili görsel" notu konur. Gerçek atölye fotoğrafı gelince onlar kullanılır.
- Yeni sayfalar ve bölümler ana sayfayla tutarlı olsun: aynı değişkenler, aynı butonlar, aynı `.cizgili` başlık imzası, siyah/beyaz bölüm ritmi.
- "Bitti" demeden önce sayfayı gerçek tarayıcıda 360, 768 ve 1280 px'te aç, ekran görüntüsüne bak. Yapamadığın kontrolü yapılmış gibi bildirme.
- **Her önemli adımdan sonra bu dosyadaki "Yapılanlar" ve "Yapılacaklar" bölümlerini güncelle.**
