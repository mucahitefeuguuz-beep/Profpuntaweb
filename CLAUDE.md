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
| `--whatsapp` / `--whatsapp-koyu` | `#128C7E` / `#0C6B60` | Yalnızca sabit WhatsApp butonu |

- Siyah ve beyaz bölümler dönüşümlü gelir. Bordo geniş zemin olarak yalnızca kapanış teklif bölümünde (`.bolum.koyu.bordo`) kullanılır.
- Siyah zeminde bordo metin kullanma, okunmaz.
- Metin kontrastı en az 4.5:1.

### Yazı tipleri

- Başlıklar: **Montserrat** 800 (h3 700), satır yüksekliği 1.12, harf aralığı -0.02em, `text-wrap: balance`.
- Metin: **Inter** 400/500/600, satır yüksekliği 1.65.
- İkisi de Google Fonts'tan, `display=swap`.
- Ölçek (akışkan, `clamp`): `--baslik-1` 34→64 px, `--baslik-2` 26→42 px, `--baslik-3` 20→24 px, `--yazi-buyuk` 17→20 px, `--yazi-normal` 16 px, `--yazi-kucuk` 14 px, `--rakam` 36→56 px (güven şeridi).
- Bölüm başlıklarının imzası `.cizgili`: başlığın üstünde 56×2 px bordo çizgi.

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

- Kaydırınca hafif belirme: `.belir` sınıfı, 600 ms, 16 px yukarı kayarak. Yalnızca `html.js` varken gizlenir, JavaScript kapalıysa içerik görünür.
- Hover geçişleri `--gecis` 180 ms; yalnızca renk, kenar ve `transform` değişir, `transition: all` yok.
- Güven şeridindeki rakamlar görününce 1,6 saniyede sayarak artar (yalnızca HTML'deki değer sayıysa).
- **Giriş sahnesi** (ana sayfa girişi): görsel veya video dosyası değil, `index.html` içine çizilmiş SVG ve `css/style.css` içindeki "Giriş sahnesi" CSS animasyonu. 4,4 saniyelik döngü: elektrotlar iner, akımla ışık parlar ve kıvılcım saçılır, kaynak çekirdeği kızarıp soğur (mavi-altın ısı halkası), elektrotlar kalkar, sac bir punta aralığı sola ilerler. Döngü kesintisiz birleşir. Renkleri `:root` içindeki `--sahne-*` değişkenleridir. Sağ üstteki düğme durdurur/oynatır (yalnızca JavaScript varsa). Sahne ekrandan çıkınca animasyon bekler. 900 px ve üstünde sahne bölümün tamamını kaplar, sol taraf yazı sütununa bağlı olarak karartılır; altında yazı sahnenin üstünde bir bloktur.
- `prefers-reduced-motion` açıksa belirme, sayma ve kaydırma animasyonu kapanır; giriş sahnesi kaynaktan hemen sonraki durağan kareyi gösterir.

### Görsel dil

- Teknik resim dili: ince siyah çizgi, bordo dolu nokta = punta kaynağı. İkonlar ve çizimler bu kurala uyar.
- Klavye odağı: 3 px bordo çerçeve, koyu zeminde beyaz.
- **Metal başlık zemini** (`.sayfa-giris.metal`, şu an yalnızca Ürünler sayfasında): görsel dosyası olmadan, yalnızca CSS. Siyahtan koyu griye geçiş, çok soluk yatay fırçalanmış metal izi, sağ üst köşede hafif bordo ışık, alt kenarda sağdan sola sönen ince bordo çizgi; 1000 px ve üstünde sağ altta iki sac kenarı ve aralarında punta noktaları. Tonları `:root` içindeki `--metal-iz`, `--metal-parlama`, `--bordo-isik` değişkenleri belirler. Başka bir iç sayfa başlığına da `metal` sınıfı eklenerek kullanılabilir.

## Klasör yapısı

| Yol | Ne işe yarar |
|---|---|
| `index.html` | Ana sayfa |
| `urunler.html` | Ürün listesi. Kartlar `js/urunler.js` verisinden kurulur |
| `urun-detay.html` | Tek şablon ürün sayfası. `?id=model-1` gibi adresle `js/urunler.js` içinden ilgili ürünü yükler |
| `hakkimizda.html` | Hakkımızda (taslak) |
| `iletisim.html` | İletişim bilgileri ve teklif formu |
| `css/style.css` | Tek stil dosyası: 1 Değişkenler, 2 Temel, 3 Yerleşim, 4 Butonlar, 5 Header, 6 Footer ve mobil bar, 7 Bileşenler, 8 Form, 9 Animasyon |
| `js/main.js` | En üstte `FIRMA` nesnesi (telefon, WhatsApp, e-posta, adres, sosyal medya): bütün sayfalar iletişim bilgisini buradan alır. Ayrıca mobil menü, belirme, sayaçlar, ürün kartları, filtre ve teklif formu |
| `js/urunler.js` | Ürün verisi: `URUNLER`, `URUN_KATEGORILERI`, `URUN_OZELLIKLERI`. Ürün eklemek için yalnızca burası düzenlenir. Her ürünün alanları: `id` (adreste görünür, benzersiz), `model`, `kategori`, `onecikan`, `aciklama`, `gorseller` (`{yol, alt}` listesi; boşsa kategori çizimi), `ozellikler`, `avantajlar`, `katalog` (PDF yolu; boşsa taslak not). `URUN_OZELLIKLERI` içinde `kartta: true` olanlar kartlarda, hepsi detay tablosunda görünür |
| `img/logo.webp` | Beyaz yazılı logo, yalnızca koyu zeminde |
| `img/hero.webp` | Arka planı silinmiş makine fotoğrafı. Girişte artık kullanılmıyor; paylaşım görseli veya Hakkımızda için saklanıyor |
| `img/ayakli-punta.webp` | Gerçek makine fotoğrafının ürün kartı boyu |
| `img/ayakli-punta.svg` | Fotoğrafı olmayan ürünler için teknik çizim |
| `img/favicon.svg` | Sekme simgesi |
| `img/Beyaz yazı logo.png`, `img/Makine görseli.png` | Kullanıcının yüklediği orijinaller. Sitede kullanılmaz, silme |
| `img/askili-punta.svg`, `img/ozel-punta.svg`, `img/punta-kesit.svg` | Şu an kullanılmıyor. Askılı veya özel makine eklenirse işe yarar |
| `PROFCU-PUNTA-BRIEF.md` | Proje talimatı. Görsel promptları 8. bölümde |
| `.claude/skills/` | frontend-design, senior-frontend, seo-optimizer |

Ortak parçalar (header, footer, mobil iletişim çubuğu, sabit WhatsApp butonu) dört sayfada aynı HTML'dir. Birini değiştirirsen dördünde de değiştir.

## Yapılanlar

### Ana sayfa (tamamlandı)

1. **Giriş:** "Üretiminize Güç Katan Punta Kaynak Makineleri", "Ücretsiz Teklif Al" ve "Ürünleri İncele" butonları. Arkada video gibi dönen punta kaynağı sahnesi (tasarım sistemi, Hareket). Önceki sürümdeki makine fotoğrafı ve işaretleri kaldırıldı (25.12.2026, kullanıcı isteği). Paragraf kontrastı döngünün en parlak anında bile en az 7.2:1.
2. **Güven şeridi:** 4 rakam, kaydırınca sayarak artar. Rakamlar `[X]`.
3. **Neden Profcu Punta:** 6 kart, her birinde SVG ikon: yerli üretim, satış sonrası servis, yedek parça garantisi, firmaya özel üretim, hızlı teslimat, eğitim desteği.
4. **Öne çıkan ürünler:** `js/urunler.js` içinde `onecikan: true` olan ilk 3 ürün. "Detaylı Bilgi" o ürünün detay sayfasına gider.
5. **Uygulama alanları:** Otomotiv yan sanayi, beyaz eşya, metal mobilya, tel ve hasır, çelik konstrüksiyon. Punta noktaları işaretli çizimlerle.
6. **Çalışma süreci:** İhtiyaç analizi → Teklif → Üretim → Teslimat ve eğitim. Adımlar kaynak çekirdeği gibi bağlı.
7. **Referanslar ve müşteri yorumları:** `[Müşteri logosu]`, `[Müşteri yorumu]`, `[Müşteri adı]` taslakları.
8. **Sıkça sorulan sorular:** 5 soru, `<details>` akordeon.
9. **Kapanış:** Bordo zemin, "Projeniz için teklif alın", teklif butonu ve telefon.

Ayrıca: header, footer, mobil iletişim çubuğu ve sağ altta sabit WhatsApp butonu. WhatsApp hazır mesajı: "Merhaba, punta kaynak makineleri hakkında bilgi almak istiyorum."

### Diğer

- **Ürünler sayfası:** 6 örnek ürün, yalnızca ayaklı kategori. Filtre butonları tek kategori varken gizli, ikinci kategori eklenince kendiliğinden çıkar. Seçili filtre adreste kalır (`?kategori=`). "Teklif İste" formu model adıyla açar (`iletisim.html?urun=...`). Model adları `[Model 1]`–`[Model 6]`, teknik değerler `[değer]`. Her kartta "Detaylı Bilgi" ve "Teklif İste" var.
- **Ürünler sayfası başlığı:** Görsel yerine CSS ile metal başlık zemini (tasarım sistemi, Görsel dil). Paragraf kontrastı en kötü noktada 5.8:1.
- **Ürün detay sayfası (`urun-detay.html`):** Tek şablon, `?id=` ile ürünü yükler. Görsel galerisi (büyük görsel, birden çok görsel varsa küçük önizlemeler), öne çıkan 4 değer, siyah başlıklı zebra satırlı teknik özellikler tablosu, avantajlar listesi, PDF katalog butonu (yol yoksa `[PDF katalog eklenecek]` taslağı), model adı dolu gelen "Bu ürün için teklif al" formu, ürüne özel WhatsApp bağlantısı ve altta 3 benzer ürün (önce aynı kategori). Sayfa başlığı ve açıklaması ürüne göre değişir. Geçersiz veya boş `id` için "Ürün bulunamadı" ekranı; JavaScript kapalıysa ürünler sayfasına yönlendiren yedek metin.
- **Teklif formu:** `iletisim.html` içinde. Ad soyad zorunlu, form bilgileri hazır bir WhatsApp mesajına dönüşür. Model alanı ürünler sayfasından dolu gelir. Tek makine tipi kaldığı için "Makine tipi" alanı kaldırıldı.
- **Yalnızca ayaklı makine:** Askılı, seyyar ve özel makine anlatan her yer kaldırıldı veya yeniden yazıldı (ana sayfa başlığı ve açıklaması, ürün kartları, SSS'deki 2 soru, dört sayfanın footer cümlesi, Hakkımızda girişi, Ürünler sayfası).
- **Görseller:** Logo ve makine fotoğrafı WebP'ye çevrildi. Görsel promptları yazıldı (brief 8. bölüm); fal.ai bakiyesi bittiği için üretilemedi.
- Beş sayfa 360, 768 ve 1280 px genişlikte Chrome'da kontrol edildi: taşma, kırık bağlantı ve konsol hatası yok.

### Proje düzeni

- `CLAUDE.md` oluşturuldu; brief `@PROFCU-PUNTA-BRIEF.md` ile içe aktarılıyor.
- Brief'e iki ekleme yapıldı: 1. bölüme "Kurulu skill'ler" tablosu, 8. bölüme Nano Banana 2 prompt kuralları ve 7 görselin promptu.
- fal.ai API anahtarı Windows kullanıcı ortam değişkeni `FAL_KEY` olarak kaydedildi, proje dosyalarında yok.
- **GitHub (25.12.2026):** Proje `https://github.com/mucahitefeuguuz-beep/Profpuntaweb` deposunun `main` dalına yüklendi. Depo herkese açık. `.gitignore` şunları dışarıda bırakır: `.claude/`, orijinal PNG'ler, brief'in `.txt` kopyası. Commit kimliği yalnızca bu depoda ayarlı: kullanıcı adı ve GitHub no-reply e-postası (kişisel e-posta kullanılmaz). Kullanıcı "GitHub'a kaydet" dediğinde commit atıp `git push` yap; istemeden push etme. Push etmeden önce dosyalarda anahtar veya şifre olmadığını kontrol et.

## Yapılacaklar

**Sıradaki oturum:** 25.12.2026: ana sayfa girişine video gibi dönen punta kaynağı animasyonu yapıldı, kullanıcının görüşü bekleniyor. 18.12.2026: ürün detay sayfası ve Ürünler başlığının metal zemini bitti, kullanıcı ikisini de onayladı. Yeni işe başlamadan kullanıcıya hangisiyle devam etmek istediğini sor: Hakkımızda sayfası, SEO adımı veya eksik bilgilerin girilmesi. Hakkımızda ve İletişim başlıklarına `metal` sınıfı eklemek kullanıcıya önerildi, cevap bekleniyor.


- [ ] **Görseller:** 5 uygulama alanı görseli: fal.ai bakiyesi yüklenince Nano Banana 2 ile ya da kullanıcı Gemini'de üretip `img/` klasörüne koyunca yerleştir. Ana sayfa girişi artık kodla çizilmiş animasyon; giriş görseli ancak kullanıcı isterse üretilir. Ürünler sayfası başlığı kullanıcı kararıyla şimdilik CSS metal zemin olarak kalıyor (18.12.2026); başlık görseli ancak kullanıcı isterse üretilir.
- [ ] **Kalan sayfalar:** Hakkımızda metni ve gerçek atölye fotoğrafları (taslak). İletişim sayfasına adres gelince harita bağlantısı.
- [ ] **Teklif formu:** WhatsApp numarası `FIRMA` içine girilince gerçek numarayla dene. Boş gönderim, Türkçe karakter ve mesaj içeriğini kontrol et.
- [ ] **SEO:** Sayfa başlıkları ve açıklamaları, Open Graph ve paylaşım görseli, `Organization` yapısal verisi, `sitemap.xml`, `robots.txt`, `canonical` (alan adı gerekir).
- [ ] **Son kontrol:** Brief 12. bölümdeki liste. Lighthouse mobilde dört başlıkta 90 ve üzeri.
- [ ] **Yayınlama:** Site bitince (taslak alanlar dolunca) GitHub Pages veya başka bir hostingle yayına aç. Kullanıcı istemeden yayına açma. Hostinge yalnızca site dosyaları gider (`*.html`, `css/`, `js/`, `img/`); md dosyaları, `.claude/` ve orijinal PNG'ler gitmez.

### Kullanıcıdan beklenen bilgiler

Telefon, WhatsApp, e-posta, adres; güven şeridindeki 4 rakam (sonuncusu "il" mi "ülke" mi); gerçek model adları ve teknik değerler; müşteri logoları ve yorumları; ürün ve atölye fotoğrafları; Hakkımızda metni; sosyal medya adresleri; alan adı; teslim süresi ve garanti koşulları.

## Kurallar

- Site dili Türkçe, `lang="tr"`. Türkçe karakterleri her yazı tipinde ve ağırlıkta kontrol et.
- Bilgi uydurma: referans, müşteri adı, yorum, sertifika, rakam, teknik değer, süre veya fiyat yazma. Eksik bilgiyi `[köşeli parantez]` içinde açıkça görünen bir taslakla bırak.
- Firma şu an yalnızca **ayaklı** punta makinesi üretiyor. Askılı, seyyar veya özel üretim makine sunulduğunu yazma.
- Kurulumu firmanın yaptığını yazma. Teslimat, eğitim ve satış sonrası servis yazılabilir.
- Ürün ve atölye görselini yapay zekâyla üretme; gerçek fotoğraf veya teknik çizim kullan. Yapay zekâ yalnızca atmosfer ve uygulama alanı görselleri için.
- Yeni sayfalar ve bölümler ana sayfayla tutarlı olsun: aynı değişkenler, aynı butonlar, aynı `.cizgili` başlık imzası, siyah/beyaz bölüm ritmi.
- "Bitti" demeden önce sayfayı gerçek tarayıcıda 360, 768 ve 1280 px'te aç, ekran görüntüsüne bak. Yapamadığın kontrolü yapılmış gibi bildirme.
- **Her önemli adımdan sonra bu dosyadaki "Yapılanlar" ve "Yapılacaklar" bölümlerini güncelle.**
