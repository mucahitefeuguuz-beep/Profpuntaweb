@PROFCU-PUNTA-BRIEF.md

# Profcu Punta web sitesi: çalışma notları

Brief yukarıda içe aktarılır ve proje talimatıdır. Bu dosya brief'i tekrar etmez: kodun bugünkü durumunu, tasarım sistemini ve sırada ne olduğunu anlatır. Brief ile bu dosya çelişirse kullanıcıya sor.

## Teknik kural

- Yalnızca sade HTML, CSS ve JavaScript. Framework, paket, derleme adımı ve Node.js kullanma.
- Site, dosyalar statik bir hostinge olduğu gibi yüklenince çalışmalı. Bağlantılar göreli olsun.
- Bilgisayarda Node.js kurulu ama site onu kullanmaz. Tarayıcı kontrolleri Python + Playwright ile gerçek Chrome'da yapılır (`channel="chrome"`).
- Anahtar, şifre veya token hiçbir proje dosyasına yazılmaz. fal.ai anahtarı Windows kullanıcı ortam değişkeni `FAL_KEY` içindedir.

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
| `--kivilcim`, `--kivilcim-beyaz`, `--kivilcim-isik` | sahnedeki kıvılcım renkleri | Yalnızca hareket ve hover ışığı: punta noktası atılırken bir an parlar, sonra bordoya soğur. Yazıda ve butonda kullanılmaz |
| `--bordo-iz`, `--bordo-parlama`, `--bordo-golge`, `--bordo-punta` | beyaz/siyah, düşük saydamlık | Bordo kapanış bölümünün metal dokusu ve punta dikişi |
| `--foto-karartma`, `-orta`, `-acik` | siyah, %94 / %62 / %30 | Fotoğraflı başlıklarda yazının arkasını koyulaştırır |
| `--header-saydam` | siyah %88 | Kaydırınca incelen header'ın zemini |

- Siyah ve beyaz bölümler dönüşümlü gelir. Bazı koyu bölümler tam siyah yerine koyu gridir (`.bolum.koyu.grafit`: ana sayfada Öne çıkan ürünler, Hakkımızda'da Üretim), arka arkaya gelen koyu yüzeyler ayrışsın diye. Bordo geniş zemin olarak yalnızca kapanış teklif bölümünde (`.bolum.koyu.bordo`) kullanılır.
- Siyah zeminde bordo metin kullanma, okunmaz.
- Metin kontrastı en az 4.5:1.

### Yazı tipleri

- Başlıklar: **Montserrat** 800 (h3 700), satır yüksekliği 1.12, harf aralığı -0.02em, `text-wrap: balance`.
- Metin: **Inter** 400/500/600, satır yüksekliği 1.65.
- İkisi de Google Fonts'tan, `display=swap`.
- Ölçek (akışkan, `clamp`): `--baslik-1` 36→80 px (yalnızca ana sayfa girişi, satır yüksekliği 1.04, harf aralığı -0.03em), `--baslik-sayfa` 34→64 px (iç sayfa h1'leri), `--baslik-2` 28→48 px, `--baslik-3` 19→22 px, kapanış başlığı 32→60 px, `--yazi-buyuk` 17→20 px, `--yazi-normal` 16 px, `--yazi-kucuk` 14 px, `--rakam` 36→56 px (güven şeridi).
- Bölüm başlıklarının imzası `.cizgili`: başlığın üstünde 56×2 px bordo çizgi.
- Teknik değerlerde (kart özellikleri, detay tablosu) rakamlar eşit genişlikte: `font-variant-numeric: tabular-nums`.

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

Kural: **giriş sahnesi dışındaki bütün hareketler yalnızca `prefers-reduced-motion` kapalıyken oynar** (`css/style.css`, "9. Animasyon", `@media (prefers-reduced-motion: no-preference)`). Ayar açıksa içerik hemen ve tam görünür, hover'da yalnızca renk ve çizgi değişir (yükselme, yakınlaşma yok). JavaScript kapalıysa gizleme kuralları (`.js`) devreye girmez, içerik görünür. Yalnızca opacity, transform/translate ve kısa süreli renk-ışık değişir. Kaydırma ile belirme `translate`, hover `transform` kullanır: ikisi birbirini ezmez. Kullanıcının kendi Windows'unda animasyonlar kapalı; hareketleri görmesi için Ayarlar → Erişim Kolaylığı → Ekran → "Windows'ta animasyonları göster" açık olmalı.

- **Belirme:** `.belir` bölümü bütün olarak 16 px aşağıdan belirir (600 ms). `.belir-grup` içindeki öğeler (kartlar, maddeler, galeri) tek tek, 60 ms arayla belirir. Bütün sayfalarda kullanılır. Sırayı `--i` değişkeni verir; `js/main.js` "Kaydırınca belirme" bloğu dosyanın sonunda, ürün kartları kurulduktan sonra çalışır.
- **Punta atma anı** (`@keyframes punta-at`, SVG için `punta-svg`): nokta beyaz-sarı parlar, büyür, bordoya soğuyarak oturur. Güven şeridinde (dikiş soldan sağa çekilir, noktalar 220 ms arayla), uygulama alanı çizimlerinde (40 nokta tek sıra, 45 ms arayla) ve çalışma sürecinde (her adımın dairesi 450 ms arayla, ardından bir sonraki adıma sac çizilir) kullanılır.
- **Giriş açılışı:** bordo çizgi uzar, başlığın iki satırı (`h1 > span`) sırayla gelir, ardından açıklama ve butonlar. Butonlar sahnedeki ilk kıvılcımın çaktığı ana (0,9 sn) denk gelir; "Ücretsiz Teklif Al" bir kez ışık halkası verir. 900 px ve üstünde altta "Aşağı kaydırın" bağlantısı (`.kaydir`), ince çizgide inen punta noktası.
- **Hover:** butonlarda renk (`--gecis` 180 ms, `transition: all` yok). Menüde alt çizgi soldan kayarak gelir. Ürün kartı 4 px yükselir, fotoğraf %5 yakınlaşır, üst kenarda bordo çizgi soldan sağa dolar (klavyeyle karta girince de). "Neden" maddelerinde sol kenarda bordo çizgi uzar, başlık bordo olur, ikondaki punta noktası parlar. Hover kuralları `@media (hover: hover)` içinde, dokunmatik ekranda takılı kalmaz.
- **Header:** 900 px ve üstünde, 24 px kaydırınca 60 px'e incelir, zemini yarı saydam ve bulanık olur, logo küçülür. Akıştaki toplam yükseklik aynı kalır (yükseklik azalırken alt boşluk artar), içerik kaymaz.
- **SSS:** cevap kayarak açılır (`::details-content` + `interpolate-size`, Chrome ve Edge'de; diğerlerinde ani açılır), "+" 45 derece dönüp "×" olur.
- Güven şeridindeki rakamlar görününce 1,6 saniyede sayarak artar (yalnızca HTML'deki değer sayıysa).
- **Giriş sahnesi** (ana sayfa girişi): görsel veya video dosyası değil, `index.html` içine çizilmiş SVG ve `css/style.css` içindeki "Giriş sahnesi" CSS animasyonu. 4,4 saniyelik döngü: elektrotlar iner, akımla ışık parlar ve kıvılcım saçılır, kaynak çekirdeği kızarıp soğur (mavi-altın ısı halkası), elektrotlar kalkar, sac bir punta aralığı sola ilerler. Döngü kesintisiz birleşir. Renkleri `:root` içindeki `--sahne-*` değişkenleridir. Sağ üstteki düğme durdurur/oynatır (yalnızca JavaScript varsa). Sahne ekrandan çıkınca animasyon bekler. 900 px ve üstünde sahne bölümün tamamını kaplar (yükseklik ekran boyu, en çok 920 px), sol taraf yazı sütununa bağlı olarak karartılır. 900 px altında sahne en üstte 16:9 bir video şerididir (alt kenarı siyaha erir), başlık ve butonlar altındadır. Kullanıcı kararıyla (26.12.2026, 25.12.2026'da yeniden onaylandı) sahne `prefers-reduced-motion` açık olanlara da hareketli görünür; durdurma düğmesi herkese açık.

### Görsel dil

- **Cam takvim** (yalnızca İletişim sayfası, `#randevu`): 21st.dev "Glass Calendar" (Ravi Katiyar) bileşeninin tasarımı, React'siz yeniden yapıldı; kaynak kodu kopyalanmadı (kod giriş gerektiriyor, lisansı belirsiz), görünüm herkese açık önizlemeden ölçüldü. Sitenin genel kuralından iki bilinçli sapma: köşe 24 px (kart) / 8 px (düğme), yarı saydam beyaz metin. Arka plan kıvılcımlı makine fotoğrafı + antrasit katman + bordo ışık; kart `rgb(0 0 0 / .2)` zemin, `blur(24px)`, `rgb(255 255 255 / .1)` kenar, büyük gölge; üstüne gelince %5 büyür. Seçili gün bordo→kırmızı geçiş, seçili saat ve seçili görünüm beyaz hap. Bulanıklığı desteklemeyen tarayıcıda kart koyu ve opak olur. Kontrast en kötü noktada 4.7:1 (yer tutucu yazı), diğer yazılar 8:1 ve üzeri.

- Teknik resim dili: ince siyah çizgi, bordo dolu nokta = punta kaynağı. İkonlar ve çizimler bu kurala uyar.
- Klavye odağı: 3 px bordo çerçeve, koyu zeminde beyaz.
- **Fotoğraflı başlık zemini** (`.sayfa-giris.foto` + `.foto-urunler` / `.foto-hakkimizda`): fotoğraf sağda görünür, sol taraf yazı için `--foto-karartma` ile koyulaşır; telefonda baştan sona koyulaşır ve küçük boy (`-k.webp`, 900 px) yüklenir. Açıklama paragrafı bu başlıklarda beyaz. Alt kenarda sağdan sola sönen ince bordo çizgi. Fotoğraflar ilgi noktası sağa gelsin diye yatay çevrildi. Kontrast en kötü noktada: paragraf 7.4:1, başlık 7.5:1 (%98 pikselde). Yeni bir sayfa için `css/style.css` içine bir `.foto-...` sınıfı eklenir.
- **Bordo kapanış dokusu:** `.bolum.bordo` üstünde fırçalanmış metal izi, sağ üstte ışık, sol altta gölge, sağ altta iki sac kenarı ve punta noktaları. Yalnızca CSS.
- **Ürün fotoğrafları:** beyaz zeminli fotoğraflar `mix-blend-mode: multiply` ile gri kart zeminine kaynaşır, beyaz kare görünmez. Kartta görsel `.kart-gorsel` çerçevesinin içindedir (yakınlaşan fotoğraf taşmasın diye).
- **Metal başlık zemini** (`.sayfa-giris.metal`, şu an hiçbir sayfada kullanılmıyor; Ürünler artık fotoğraflı başlıkta): görsel dosyası olmadan, yalnızca CSS. Siyahtan koyu griye geçiş, çok soluk yatay fırçalanmış metal izi, sağ üst köşede hafif bordo ışık, alt kenarda sağdan sola sönen ince bordo çizgi; 1000 px ve üstünde sağ altta iki sac kenarı ve aralarında punta noktaları. Tonları `:root` içindeki `--metal-iz`, `--metal-parlama`, `--bordo-isik` değişkenleri belirler. Başka bir iç sayfa başlığına da `metal` sınıfı eklenerek kullanılabilir.

## Klasör yapısı

| Yol | Ne işe yarar |
|---|---|
| `index.html` | Ana sayfa |
| `urunler.html` | Ürün listesi. Kartlar `js/urunler.js` verisinden kurulur |
| `urun-detay.html` | Tek şablon ürün sayfası. `?id=model-1` gibi adresle `js/urunler.js` içinden ilgili ürünü yükler |
| `hakkimizda.html` | Hakkımızda: fotoğraflı başlık, firma metni (taslak), neler yapıyoruz, 3 görsellik üretim galerisi (görseller taslak), kapanış çağrısı |
| `iletisim.html` | Yalnızca cam görünümlü randevu takvimi (`#randevu`): sayfa başlığı fotoğraflı bölümün içinde, altında takvim kartı ve bilgi kartı. Teklif formu ve "Doğrudan ulaşın" listesi kullanıcı kararıyla (25.12.2026) kaldırıldı; iletişim bilgileri footer'da ve mobil çubukta |
| `css/style.css` | Tek stil dosyası: 1 Değişkenler, 2 Temel, 3 Yerleşim, 4 Butonlar, 5 Header, 6 Footer ve mobil bar, 7 Bileşenler, 8 Form, 9 Animasyon |
| `js/main.js` | En üstte `FIRMA` nesnesi (telefon, e-posta, adres, sosyal medya; teklif formu `FIRMA.eposta` adresine gelir): bütün sayfalar iletişim bilgisini buradan alır. Ayrıca mobil menü, belirme, sayaçlar, ürün kartları, filtre ve teklif formu |
| `css/randevu.css` | Yalnızca İletişim sayfası: randevu takviminin cam tasarımı. Kendi `--cam-*` değişkenleri `.randevu` içinde; sitenin genel değişkenlerini kullanır |
| `js/randevu.js` | Yalnızca İletişim sayfası: takvim (gün, saat, ay, görünüm, klavye) ve randevu talebinin FormSubmit ile gönderimi. En üstte `RANDEVU_SAATLERI` (seçilebilen saatler) ve `RANDEVU_ILERI_AY` (kaç ay ileriye kadar). `FIRMA` nesnesini `js/main.js`'ten okur, bu yüzden ondan sonra yüklenir |
| `js/urunler.js` | Ürün verisi: `URUNLER`, `URUN_KATEGORILERI`, `URUN_OZELLIKLERI`. Ürün eklemek için yalnızca burası düzenlenir. Her ürünün alanları: `id` (adreste görünür, benzersiz), `model`, `kategori`, `onecikan`, `aciklama`, `gorseller` (`{yol, alt}` listesi; boşsa kategori çizimi), `ozellikler`, `avantajlar`, `katalog` (PDF yolu; boşsa taslak not). `URUN_OZELLIKLERI` içinde `kartta: true` olanlar kartlarda, hepsi detay tablosunda görünür |
| `img/logo.webp` | Beyaz yazılı logo, yalnızca koyu zeminde |
| `img/urun1-aci.webp` … `img/urun4-on.webp` | Kullanıcının makine fotoğrafları (7 adet: Model 1 tek açı, Model 2–4 yan ve ön). Beyaz kenarları kırpılmış, 1000 px yükseklik, 19–51 KB |
| `img/baslik-urunler.webp`, `-k.webp` | Ürünler başlık zemini (kıvılcım saçan makine). 1600 px / telefonda 900 px, yatay çevrilmiş |
| `img/baslik-hakkimizda.webp`, `-k.webp` | Hakkımızda başlık zemini (kaynak yapan usta). 1600 px / telefonda 900 px, yatay çevrilmiş |
| `img/urun*.jpg`, `img/punta-kaynak-logosuz.jpg`, `img/kaynak görüntüsü.jpg` | Kullanıcının yüklediği orijinaller. Sitede kullanılmaz, GitHub'a gitmez, silme |
| `img/hero.webp` | Arka planı silinmiş makine fotoğrafı. Girişte artık kullanılmıyor; paylaşım görseli için saklanıyor |
| `img/ayakli-punta.webp` | Eski makine fotoğrafı (alttan kesik). Artık hiçbir üründe kullanılmıyor |
| `img/ayakli-punta.svg` | Fotoğrafı olmayan ürünler için teknik çizim |
| `img/favicon.svg` | Sekme simgesi |
| `img/Beyaz yazı logo.png`, `img/Makine görseli.png` | Kullanıcının yüklediği orijinaller. Sitede kullanılmaz, silme |
| `img/askili-punta.svg`, `img/ozel-punta.svg`, `img/punta-kesit.svg` | Şu an kullanılmıyor. Askılı veya özel makine eklenirse işe yarar |
| `PROFCU-PUNTA-BRIEF.md` | Proje talimatı. Görsel promptları 8. bölümde |
| `.claude/skills/` | frontend-design, senior-frontend, seo-optimizer |

Ortak parçalar (header, footer, mobil iletişim çubuğu, sabit e-posta butonu) beş sayfada aynı HTML'dir. Birini değiştirirsen beşinde de değiştir.

## Yapılanlar

### Ana sayfa (tamamlandı)

1. **Giriş:** "Üretiminize Güç Katan / Punta Kaynak Makineleri" (iki satır, 80 px), "Ücretsiz Teklif Al" ve "Ürünleri İncele" (56 px yükseklik). Arkada video gibi dönen punta kaynağı sahnesi, açılışta başlık satır satır gelir (tasarım sistemi, Hareket). Bilgisayarda ekran boyu, altta "Aşağı kaydırın". Paragraf kontrastı döngünün en parlak anında en az 10.7:1.
2. **Güven şeridi:** 4 rakam bir punta dikişi boyunca dizili: üstte iki ince sac çizgisi, her rakamın başında bordo punta noktası; görününce dikiş çekilir, noktalar sırayla atılır, rakamlar sayarak artar. Rakamlar `[X]`.
3. **Neden Profcu Punta:** 6 madde, her birinde SVG ikon: yerli üretim, satış sonrası servis, yedek parça garantisi, firmaya özel üretim, hızlı teslimat, eğitim desteği. 900 px ve üstünde başlık solda sabit (sticky), maddeler sağda ince çizgilerle alt alta; hover'da sol bordo çizgi ve parlayan punta noktası.
4. **Öne çıkan ürünler:** Koyu gri zemin. `js/urunler.js` içinde `onecikan: true` olan ilk 3 ürün (şu an Model 1, 3, 4). Kartlar fotoğraflı, hover'da yükselir. "Detaylı Bilgi" o ürünün detay sayfasına gider.
5. **Uygulama alanları:** Otomotiv yan sanayi, beyaz eşya, metal mobilya, tel ve hasır, çelik konstrüksiyon. Punta noktaları işaretli çizimlerle; görününce noktalar tek tek, kıvılcım gibi parlayarak atılır.
6. **Çalışma süreci:** İhtiyaç analizi → Teklif → Üretim → Teslimat ve eğitim. Adımlar kaynak çekirdeği gibi bağlı; görününce daireler sırayla kaynaklanır, aralarına sac çizilir.
7. **Referanslar ve müşteri yorumları:** `[Müşteri logosu]`, `[Müşteri yorumu]`, `[Müşteri adı]` taslakları. **Gizli** (`hidden`, 26.12.2026 kullanıcı kararı): gerçek logo ve yorumlar gelince `hidden` silinip doldurulur.
8. **Sıkça sorulan sorular:** 5 soru, `<details>` akordeon; kayarak açılır, "+" "×" olur.
9. **Kapanış:** Bordo zemin üstünde metal dokusu ve punta dikişi, büyük başlık "Projeniz için teklif alın", teklif butonu ve telefon.

Ayrıca: header, footer, mobil iletişim çubuğu (Ara, E-posta, Teklif Al) ve 900 px ve üstünde sağ altta sabit bordo e-posta butonu (`.eposta-btn`). E-posta bağlantıları "Punta kaynak makineleri hakkında" konusuyla açılır; adres girilene kadar iletişim sayfasına gider.

### Diğer

- **Ürünler sayfası:** 4 ürün, hepsi kullanıcının gerçek fotoğraflarıyla (Model 1 tek fotoğraf, Model 2–4 iki açı; Model 4 beş elektrot kafalı çerçeve gövdeli makine). Fotoğrafı olmayan Model 5 ve 6 `js/urunler.js` içinde yorum satırında, silinmedi. Yalnızca ayaklı kategori. Kartlar sırayla belirir. Filtre butonları tek kategori varken gizli, ikinci kategori eklenince kendiliğinden çıkar. Seçili filtre adreste kalır (`?kategori=`). "Teklif İste" formu model adıyla açar (`iletisim.html?urun=...`). Model adları `[Model 1]`–`[Model 4]`, teknik değerler `[değer]`. Her kartta "Detaylı Bilgi" ve "Teklif İste" var.
- **Ürünler sayfası başlığı:** Kullanıcının yüklediği kıvılcımlı makine fotoğrafıyla fotoğraflı başlık (tasarım sistemi, Görsel dil). Önceki CSS metal zemin yerine.
- **Hakkımızda:** Kaynak yapan usta fotoğrafıyla fotoğraflı başlık; "Firmamız" (metin taslak) yanında "Üretim / Teslimat ve eğitim / Servis ve yedek parça" listesi (sitede zaten yazan bilgilerle); koyu gri "Üretim" bölümünde 1 geniş + 2 küçük görsellik galeri, görseller gelene kadar `[... görseli eklenecek]` taslağı; bordo kapanış çağrısı.
- **Ürün detay sayfası (`urun-detay.html`):** Tek şablon, `?id=` ile ürünü yükler. Görsel galerisi (büyük görsel, birden çok görsel varsa küçük önizlemeler), öne çıkan 4 değer, siyah başlıklı zebra satırlı teknik özellikler tablosu, avantajlar listesi, PDF katalog butonu (yol yoksa `[PDF katalog eklenecek]` taslağı), model adı dolu gelen "Bu ürün için teklif al" formu, konusu model adıyla dolu "Sorunuz mu var? E-posta gönderin" bağlantısı ve altta 3 benzer ürün (önce aynı kategori). Sayfa başlığı ve açıklaması ürüne göre değişir. Geçersiz veya boş `id` için "Ürün bulunamadı" ekranı; JavaScript kapalıysa ürünler sayfasına yönlendiren yedek metin.
- **Randevu takvimi (25.12.2026):** İletişim sayfasında teklif formunun altında koyu, fotoğraflı bir bölüm. Takvim kartı: Haftalık (ayın günleri yatay kayar, seçili gün ortaya gelir) ve Aylık (pazartesiyle başlayan 7 sütunlu tablo) görünüm, ay okları (geçmiş aya gidilmez, en çok 6 ay ileri), "Bugüne dön" düğmesi, 09:00–17:00 saatleri, "Not ekle…" ve "Talep oluştur" (bilgilere geçer). Geçmiş günler ve bugünün geçen saatleri seçilemez; bugünün saati kalmadıysa yarın seçili gelir. Klavye: oklar gün/saat değiştirir (yukarı/aşağı bir hafta), Home/End, ayın sonundan sonraki aya geçer. Bilgi kartı: seçilen zamanın özeti, görüşme türü (Telefon / Görüntülü / Yüz yüze), ad, soyad, telefon (en az 10 rakam), e-posta (zorunlu), firma (isteğe bağlı). Hatalar alanın altında Türkçe; düzeltildiği an silinir. Gönderim teklif formuyla aynı FormSubmit adresine (`FIRMA.eposta`); konu "Randevu talebi: 01.01.2027 09:00, Telefon görüşmesi (Ad Soyad)"; `_autoresponse` ile müşteriye "talebiniz alındı, kesin randevu değildir" e-postası gider. Ekranda ve e-postada hiçbir yerde kesin randevu denmez. **Randevular hiçbir yere kaydedilmez:** dolu saat bilinmez, aynı saate iki talep gelebilir. JavaScript kapalıysa takvim yerine "telefonla arayın" notu çıkar. Testler sahte FormSubmit yanıtlarıyla yapıldı (başarılı, hata, e-posta tanımsız, Türkçe karakterler); teklif formunun gönderimi değişmedi.
- **İletişim sayfası sadeleşti (25.12.2026, kullanıcı kararı):** Üstteki teklif formu ve "Doğrudan ulaşın" listesi kaldırıldı, yalnızca randevu takvimi ve bilgi kartı kaldı. Sayfa başlığı (h1 "İletişim ve teklif") randevu bölümünün içine alındı. Bütün sayfalardaki "Teklif Al", "Ücretsiz Teklif Al" ve "Teklif İste" bağlantıları `iletisim.html#randevu` adresine gider. Ürün kartlarındaki "Teklif İste" model adını `?urun=` ile getirir: randevu kartında "Makine: ..." olarak görünür, e-postada "Makine modeli" satırı ve konuda yer alır.
- **Teklif formu (26.12.2026'dan beri e-postayla):** Artık yalnızca `urun-detay.html` içinde (İletişim sayfasından kaldırıldı). Kullanıcı kararıyla talepler WhatsApp yerine e-postayla gelir. Gönderimi FormSubmit (formsubmit.co, ücretsiz, hesap gerekmez) yapar: `fetch` ile `https://formsubmit.co/ajax/<FIRMA.eposta>` adresine JSON; e-posta tablo şablonuyla, konu "Teklif talebi: model (ad)", "Yanıtla" müşterinin adresine gider; `_honey` spam tuzağı var. Alanlar: ad soyad ve e-posta zorunlu; telefon, firma, model, sac, parça ve adet isteğe bağlı. Durumlar: gönderiliyor (düğme kilitli), başarılı (form temizlenir, teşekkür), hata veya 15 sn zaman aşımı (müşteriye bilgileri dolu bir `mailto:` bağlantısı). **İlk gönderimde FormSubmit, FIRMA.eposta adresine bir onay e-postası yollar; "Activate Form" bağlantısına bir kez tıklanmadan formlar çalışmaz.** FormSubmit gönderileri 30 gün saklar. Testler gerçek servise istek atmadan, tarayıcıda sahte yanıtlarla yapıldı. Ürün detayındaki "Sorunuz mu var?" bağlantısı ve SSS'deki çizim gönderme cümlesi de e-postaya çevrildi; İletişim sayfasında e-posta listenin başında. **Sitede WhatsApp yok** (26.12.2026 kullanıcı kararı): alt çubuk, footer, İletişim listesi, sabit düğme, SSS ve boş ürün listesindeki WhatsApp bağlantıları e-postaya çevrildi; `FIRMA.whatsapp`, `whatsappLinki` ve `--whatsapp` renkleri silindi.
- **Yalnızca ayaklı makine:** Askılı, seyyar ve özel makine anlatan her yer kaldırıldı veya yeniden yazıldı (ana sayfa başlığı ve açıklaması, ürün kartları, SSS'deki 2 soru, dört sayfanın footer cümlesi, Hakkımızda girişi, Ürünler sayfası).
- **Görseller:** Logo ve makine fotoğrafı WebP'ye çevrildi. Görsel promptları yazıldı (brief 8. bölüm); fal.ai bakiyesi bittiği için üretilemedi. 25.12.2026: kullanıcının 7 ürün ve 2 atmosfer fotoğrafı WebP'ye çevrilip yerleştirildi. Hakkımızda atölye görselleri için 3 prompt yazıldı (brief 8. bölüm); fal.ai hâlâ "Exhausted balance" verdiği için üretilemedi.
- **Tasarım güncellemesi (25.12.2026):** Kullanıcının onayladığı 15 öneri uygulandı: büyük giriş başlığı ve açılış sırası, güven şeridi dikişi, Neden bölümünün yeni düzeni, kart hover, uygulama alanlarında punta atma, süreç çizgisi, bordo kapanış dokusu, SSS açılışı, yazı ölçeği, hizalı rakamlar, kıvılcım vurgusu, koyu gri bölümler, bütün sayfalarda sıralı belirme, menü alt çizgisi ve incelen header. Ayrıntılar tasarım sistemi, Hareket ve Görsel dil başlıklarında.
- Beş sayfa 360, 768 ve 1280 px genişlikte Chrome'da kontrol edildi (son kontrol 25.12.2026, hareket açık ve kapalı, JavaScript kapalı): taşma, kırık görsel ve konsol hatası yok; header incelince içerik kaymıyor; hareketi azalt açıkken gizli kalan öğe yok.

### Proje düzeni

- `CLAUDE.md` oluşturuldu; brief `@PROFCU-PUNTA-BRIEF.md` ile içe aktarılıyor.
- Brief'e iki ekleme yapıldı: 1. bölüme "Kurulu skill'ler" tablosu, 8. bölüme Nano Banana 2 prompt kuralları ve 7 görselin promptu.
- fal.ai API anahtarı Windows kullanıcı ortam değişkeni `FAL_KEY` olarak kaydedildi, proje dosyalarında yok.
- **GitHub (25.12.2026):** Proje `https://github.com/mucahitefeuguuz-beep/Profpuntaweb` deposunun `main` dalına yüklendi. Depo herkese açık. `.gitignore` şunları dışarıda bırakır: `.claude/`, orijinal PNG'ler ve JPG'ler (`img/*.jpg`), brief'in `.txt` kopyası. Commit kimliği yalnızca bu depoda ayarlı: kullanıcı adı ve GitHub no-reply e-postası (kişisel e-posta kullanılmaz). Kullanıcı "GitHub'a kaydet" dediğinde commit atıp `git push` yap; istemeden push etme. Push etmeden önce dosyalarda anahtar veya şifre olmadığını kontrol et.

## Yapılacaklar

**Sıradaki oturum (25.12.2026 sonu):** Tasarım güncellemesi bitti ve GitHub'a yüklendi. Kararlar: giriş sahnesi herkese hareketli (diğer hareketler "hareketi azalt" ayarına uyar); referanslar gizli; WhatsApp yok, teklif formu FormSubmit ile e-postayla gelir; Hakkımızda atölye görselleri yapay zekâyla üretilecek. Bekleyenler: (1) fal.ai şimdilik bekliyor (kullanıcı kararı, 25.12.2026); bakiye yüklenince brief 8. bölümdeki 3 Hakkımızda promptu ile `img/atolye.webp`, `img/elektrot-isciligi.webp`, `img/kumanda-panosu.webp` üret, galeriye "Temsili görsel" notuyla yerleştir; (2) kullanıcı e-posta adresini verince `FIRMA.eposta` ve deneme gönderimi; (3) Model 1–4'ün gerçek adları ve teknik değerleri. Model 4'ün "Ayaklı punta makinesi" kategorisinde kalması kullanıcı tarafından onaylandı (25.12.2026). Kullanıcı başlık fotoğraflarının kullanım iznini kendisi kontrol edecek.

- [ ] **Görseller:** Hakkımızda için 3 atölye görseli (yukarıda). 5 uygulama alanı görseli: fal.ai bakiyesi yüklenince Nano Banana 2 ile ya da kullanıcı Gemini'de üretip `img/` klasörüne koyunca yerleştir. Ana sayfa girişi artık kodla çizilmiş animasyon; giriş görseli ancak kullanıcı isterse üretilir. Ürünler ve Hakkımızda başlıkları kullanıcının fotoğraflarıyla yapıldı. İletişim başlığı düz siyah.
- [ ] **Kalan sayfalar:** Hakkımızda firma metni (taslak). İletişim sayfasına adres gelince harita bağlantısı.
- [ ] **Randevu:** Gerçek rezervasyon için (dolu saatleri göstermek, çakışmayı önlemek) bir kayıt yeri gerekir; şu an yalnızca e-posta talebi. Kullanıcı isterse seçenekler: Cal.com veya Google Takvim randevu sayfası (sunucusuz, en kolay), ya da Vercel Function + veritabanı ile kendi sistemi. Deneme gönderiminde `_autoresponse` e-postasının müşteriye geldiğini de kontrol et; FormSubmit randevu formu için ayrıca onay isteyebilir.
- [ ] **Teklif formu:** E-posta adresi `FIRMA.eposta` içine girilince kullanıcıyla birlikte bir deneme gönderimi yap, FormSubmit onay e-postasındaki "Activate Form" bağlantısına kullanıcı tıklasın, sonra gelen e-postanın içeriğini ve Türkçe karakterleri kontrol et. KVKK aydınlatma metni gerekip gerekmediğini kullanıcıya hatırlat.
- [ ] **SEO:** Sayfa başlıkları ve açıklamaları, Open Graph ve paylaşım görseli, `Organization` yapısal verisi, `sitemap.xml`, `robots.txt`, `canonical` (alan adı gerekir).
- [ ] **Son kontrol:** Brief 12. bölümdeki liste. Lighthouse mobilde dört başlıkta 90 ve üzeri.
- [ ] **Yayınlama:** Site bitince (taslak alanlar dolunca) GitHub Pages veya başka bir hostingle yayına aç. Kullanıcı istemeden yayına açma. Hostinge yalnızca site dosyaları gider (`*.html`, `css/`, `js/`, `img/` içindeki `.webp` ve `.svg`); md dosyaları, `.claude/` ve orijinal PNG/JPG'ler gitmez.

### Kullanıcıdan beklenen bilgiler

Teklif e-postalarının geleceği e-posta adresi (kullanıcı kendi adresini verecek), telefon, adres; güven şeridindeki 4 rakam (sonuncusu "il" mi "ülke" mi); gerçek model adları ve teknik değerler; müşteri logoları ve yorumları; ürün ve atölye fotoğrafları; Hakkımızda metni; sosyal medya adresleri; alan adı; teslim süresi ve garanti koşulları.

## Kurallar

- Site dili Türkçe, `lang="tr"`. Türkçe karakterleri her yazı tipinde ve ağırlıkta kontrol et.
- Bilgi uydurma: referans, müşteri adı, yorum, sertifika, rakam, teknik değer, süre veya fiyat yazma. Eksik bilgiyi `[köşeli parantez]` içinde açıkça görünen bir taslakla bırak.
- Firma şu an yalnızca **ayaklı** punta makinesi üretiyor. Askılı, seyyar veya özel üretim makine sunulduğunu yazma.
- **WhatsApp kullanma.** Kullanıcı kararıyla (26.12.2026) iletişim e-posta (teklif formu) ve telefonla yapılır. Brief'teki WhatsApp maddeleri (giriş butonu, mobil çubuk, formun WhatsApp mesajına dönüşmesi) bu kararla geçersizdir; tekrar sorma.
- Kurulumu firmanın yaptığını yazma. Teslimat, eğitim ve satış sonrası servis yazılabilir.
- Ürün görselini yapay zekâyla üretme; gerçek fotoğraf veya teknik çizim kullan. Yapay zekâ atmosfer ve uygulama alanı görselleri için kullanılır. **İstisna (25.12.2026 kullanıcı kararı):** Hakkımızda'daki atölye ve üretim görselleri yapay zekâyla üretilir. Bu görsellerde insan yüzü ve firmanın ürünü sanılabilecek bitmiş makine olmaz (yalnızca bakır parçalar, pano, atölye ortamı); galeride köşelerine "Temsili görsel" notu konur. Gerçek atölye fotoğrafı gelince onlar kullanılır.
- Yeni sayfalar ve bölümler ana sayfayla tutarlı olsun: aynı değişkenler, aynı butonlar, aynı `.cizgili` başlık imzası, siyah/beyaz bölüm ritmi.
- "Bitti" demeden önce sayfayı gerçek tarayıcıda 360, 768 ve 1280 px'te aç, ekran görüntüsüne bak. Yapamadığın kontrolü yapılmış gibi bildirme.
- **Her önemli adımdan sonra bu dosyadaki "Yapılanlar" ve "Yapılacaklar" bölümlerini güncelle.**
