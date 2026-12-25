# Profcu Punta kurumsal web sitesi: proje talimatı

Profcu Punta için yayına hazır, yüksek kaliteli bir kurumsal web sitesi yap. Firma, sanayi için ayaklı ve askılı punta kaynak makineleri üretiyor.

Sitenin tek ana işi var: ziyaretçiyi teklif istemeye ve WhatsApp ya da telefonla iletişime geçirmek. Tasarım ve içerik kararlarını bu amaca göre ver.

## 1. Önce skill'leri kur

Proje klasöründe sırayla çalıştır:

```
npx claude-code-templates@latest --skill creative-design/frontend-design
npx claude-code-templates@latest --skill development/senior-frontend
npx claude-code-templates@latest --skill business-marketing/seo-optimizer
```

- Komutlar Node.js ister. `node --version` çalışmıyorsa dur ve kullanıcıdan https://nodejs.org adresindeki LTS sürümünü kurmasını iste.
- Kurulumdan sonra `.claude/skills/` klasöründe üç skill'in de bulunduğunu kontrol et. Skill'ler listende görünmüyorsa kullanıcıdan Claude Code'u yeniden başlatmasını iste.

| Skill | Ne zaman kullan |
|---|---|
| `frontend-design` | Görsel tasarıma başlamadan önce ve tasarımı eleştirirken |
| `senior-frontend` | HTML, CSS ve JavaScript yazarken, tarayıcıda kontrol ederken |
| `seo-optimizer` | Sayfa içerikleri oturduktan sonra, başlık, açıklama ve yapısal veri için |

Bir skill bu dosyayla çelişirse bu dosya geçerlidir. Beklenen çelişkiler:

- Renkler, yazı tipleri ve hafif fade-in animasyonu kullanıcının kararıdır. `frontend-design` bunları sıradan bulsa da değiştirme. Özgünlüğü yerleşimde, görsellerde, tipografi ölçeğinde ve metinde ara.
- `senior-frontend` içindeki React ve derleme adımları burada geçersizdir. Erişilebilirlik, form durumları ve tarayıcıda doğrulama kuralları geçerlidir.
- `seo-optimizer` içindeki kelime sayısı ve anahtar kelime yoğunluğu hedeflerini uygulama. Metni uzatmak için doldurma yazma.

### Kurulu skill'ler

Üç skill de kurulu. Yukarıdaki kurulum komutlarını yeniden çalıştırmaya gerek yok.

| Skill | Dosyası | Durum |
|---|---|---|
| `frontend-design` | `.claude/skills/frontend-design/SKILL.md` | Kurulu. Ana sayfa tasarımında kullanıldı. |
| `senior-frontend` | `.claude/skills/senior-frontend/SKILL.md` | Kurulu. Kodlamada ve tarayıcı kontrolünde kullanıldı. |
| `seo-optimizer` | `.claude/skills/seo-optimizer/SKILL.md` | Kurulu. SEO adımında kullanılacak. |

Tarayıcı kontrolleri Python + Playwright ile gerçek Chrome'da yapılıyor. Bilgisayarda artık Node.js var ama site ona bağlı değildir.

## 2. Mevcut durum

Klasörde çalışan bir ilk sürüm olabilir. Varsa önce oku ve üzerine kur: tasarım değişkenleri, header, footer, mobil menü ve WhatsApp formu hazırdır. Yoksa aynı yapıyı sıfırdan oluştur.

```
index.html
urunler.html
hakkimizda.html
iletisim.html
css/style.css
js/main.js      (firma bilgileri en üstteki FIRMA nesnesinde)
img/
```

İletişim bilgileri tek yerde, `js/main.js` içindeki `FIRMA` nesnesinde durur ve bütün sayfalara oradan dağılır. Bu düzeni koru.

## 3. Değişmez kurallar

- Yalnızca HTML, CSS ve JavaScript kullan. Framework, paket ve derleme adımı ekleme.
- Dosyalar ücretsiz bir statik hostinge olduğu gibi yüklenince çalışmalı. Bağlantılar göreli olsun.
- Önce mobil tasarla.
- Site dili Türkçe, `lang="tr"`. Türkçe karakterleri her yazı tipinde ve her ağırlıkta kontrol et.
- **Bilgi uydurma.** Kuruluş yılı, müşteri adı, referans, sertifika, garanti süresi, teknik değer, fiyat ve müşteri yorumu yalnızca kullanıcı verirse yazılır. Eksik bilgiyi açıkça işaretli bir taslak alanla göster ve sonda listele.

## 4. Hedef kitle

| Kim | Sitede ne arar |
|---|---|
| Fabrika sahibi | Firma güvenilir mi, yatırım işini görür mü |
| Üretim müdürü | Makine kendi parçasını ve sac kalınlığını kaynatır mı |
| Satın alma sorumlusu | Hızlı teklif, net iletişim bilgisi, karşılaştırılabilir teknik değer |

Üçünün de zamanı az. Metinler kısa, somut ve teknik olarak doğru olsun. "Kaliteli çözümler", "sektörün lideri" gibi her firmanın yazabileceği cümleleri kullanma.

## 5. Tasarım sistemi

Bütün renkleri ve ölçüleri `:root` içinde CSS değişkeni olarak tanımla. Bileşenlerde doğrudan renk kodu yazma.

| Renk | Kod | Kullanım |
|---|---|---|
| Bordo | `#7A1F2B` | Ana renk: butonlar ve vurgular |
| Koyu bordo | `#5A1520` | Buton hover |
| Siyah | `#0E0E0E` | Koyu bölümler, header, footer |
| Koyu gri | `#1C1C1C` | Koyu zemin üstündeki yüzeyler |
| Beyaz | `#FFFFFF` | Ana zemin |
| Açık gri | `#F4F4F4` | Açık bölümler |

- **Tarz:** şık, güçlü, endüstriyel, premium.
- **Ritim:** siyah ve beyaz bölümler dönüşümlü gelsin.
- **Bordo ölçülü kullanılsın:** butonlar, ince çizgiler ve küçük vurgular. Geniş bordo zemin yapma. Siyah üzerinde bordo metin okunmaz, orada beyaz metin kullan.
- **Yazı tipleri:** başlıklarda Montserrat (kalın), metinlerde Inter. İkisi de Google Fonts'tan.
- **Biçim:** bol boşluk, keskin hatlar, 4px köşe yuvarlatma, ince bordo çizgi detayları.
- **Hareket:** kaydırınca hafif fade-in. `prefers-reduced-motion` açıksa kapat. JavaScript çalışmazsa içerik yine görünsün.
- **Logo:** gerçek logo gelene kadar "PROFCU PUNTA" metin logosu. Sonradan görselle kolayca değiştirilebilsin.

Özgünlüğü konunun kendisinden çıkar: elektrotlar, sac katmanları, kaynak çekirdeği, teknik resim dili. Hazır şablona benzeyen bir sonuç kabul edilmez.

## 6. Ortak bölümler

- **Header:** logo, menü, "Teklif Al" butonu. Mobilde hamburger menü. Kaydırınca üstte kalır, bulunulan sayfa işaretlidir.
- **Footer:** iletişim bilgileri, menü, sosyal medya, telif.
- **Mobil iletişim çubuğu:** ekranın altında sabit "Ara", "WhatsApp" ve "Teklif Al".

## 7. Sayfalar

### Ana sayfa
Ziyaretçi ilk ekranda firmanın ne ürettiğini anlamalı ve teklif isteyebilmeli.

- Giriş: net başlık, kısa açıklama, "Teklif Al" ve WhatsApp butonları, güçlü bir görsel
- İki makine tipi: hangisi hangi işe uygun
- Teklif için gereken bilgiler: sac cinsi ve kalınlığı, parça ölçüleri, üretim adedi
- Firma hakkında kısa bölüm (gerçek bilgi gelirse)
- Kapanışta teklif çağrısı

### Ürünler
- Ayaklı punta makineleri: makine sabit durur, parça elektrotların arasına getirilir
- Askılı punta makineleri: kaynak pensi parçaya götürülür
- İki tipin kısa karşılaştırması, seçim yapmaya yardım edecek şekilde
- Her ürün için teknik değer tablosu: güç (kVA), kaynatılabilen sac kalınlığı, kol boyu, elektrot kuvveti, besleme, soğutma. Değerler gelene kadar tabloyu yayına koyma, eksik listesine yaz.
- Her ürünün teklif butonu, formda o makineyi seçili getirsin

### Hakkımızda
- Firmanın ne ürettiği, nerede ürettiği, kime ürettiği
- Gerçek atölye ve ekip fotoğrafları için alan
- Teklif çağrısı

### İletişim ve teklif
- Form alanları: ad soyad (zorunlu), firma, makine tipi, sac cinsi ve kalınlığı, parça ve üretim adedi
- Form gönderilince bilgiler hazır bir WhatsApp mesajına dönüşür. Sunucu gerekmez.
- Ziyaretçiye mesajı WhatsApp'tan ayrıca göndermesi gerektiğini söyle
- Yanında telefon, WhatsApp, e-posta ve adres. Adres gelince harita bağlantısı ekle.

## 8. Görseller

Görseller fal.ai üzerindeki **Nano Banana 2** (`fal-ai/nano-banana-2`) ile üretilir. API anahtarı proje klasöründe değil, Windows kullanıcı ortam değişkeni `FAL_KEY` içinde durur. Anahtarı hiçbir dosyaya yazma: klasör hostinge ve GitHub'a yüklenir.

### Prompt yazım kuralları

- Anahtar kelime listesi değil, sahneyi anlatan tek paragraf yaz: konu, kompozisyon, ışık, kamera ve objektif, renk paleti.
- Oran ve çözünürlüğü prompta değil, API'nin `aspect_ratio` ve `resolution` alanlarına ver.
- Direnç punta kaynağını açıkça tarif et. Model "kaynak" görünce ark kaynağı çizer. Torç, kaynak çubuğu, ark alevi ve kaynak dikişi olmadığını yaz. Punta izi: yaklaşık 5 mm çapında, hafif çökük, mavi-altın ısı halkalı yuvarlak iz.
- Başlık gelecek görsellerde boş alanın yerini yaz ("sol yarı neredeyse siyah boşluk").
- Her promptun sonunda: insan yok, yazı yok, logo yok, filigran yok.
- Uygulama alanı görselleri tek seri gibi dursun: aynı açık gri zemin, aynı ışık, aynı objektif.

### Promptlar

**Ana sayfa giriş görseli** (img/hero; oran 16:9, çözünürlük 2K)

> A cinematic, photorealistic close-up of resistance spot welding on a modern sheet-metal production line. In the right third of the frame, two water-cooled copper-alloy electrode caps with rounded, truncated-cone tips clamp two overlapping galvanized steel sheets from above and below, held by heavy machined copper electrode arms. At the contact point a single short burst of bright orange sparks sprays sideways in fine, thin streaks. This is resistance spot welding, not arc welding: there is no welding torch, no electric arc flame, no welding rod and no molten weld bead. Along the sheet edge a neat row of small round spot-weld marks with a faint blue-gold heat tint shows the welds already made. The left half of the image is calm, almost black negative space with only a soft, out-of-focus hint of factory depth, so a white headline can sit there legibly. Low-key lighting: warm light from the sparks, a cool neutral key light on the copper, and a subtle deep burgundy wine-red rim light outlining the electrode arms. Full-frame camera, 100 mm lens at f/4, very fast shutter freezing every spark, shallow depth of field, ultra-sharp copper texture and metal grain. Palette of charcoal and steel grey; copper, spark orange and the burgundy rim are the only warm colours. No people, no hands, no text, no lettering, no logos, no watermarks.

**İç sayfa başlık zemini** (Ürünler, Hakkımızda, İletişim başlıkları; oran 21:9, çözünürlük 2K)

> A wide, photorealistic, low-key photograph of neatly stacked cut cold-rolled steel sheets in a clean metal fabrication workshop. The sheet edges form fine parallel horizontal lines across the frame and catch a low raking side light from the right that reveals brushed metal grain and tiny shear burrs. Most of the frame, especially the left two thirds, falls into deep charcoal shadow so white text can be placed over it. Black, graphite and steel-grey tones only, with a faint deep burgundy reflection on a few sheet edges. 50 mm lens at f/5.6, sharp focus on the nearest edges with soft falloff behind. No people, no machines, no text, no logos, no watermarks.

**İç sayfa başlık zemini, ikinci seçenek: punta izi** (Ürünler sayfası başlığı; oran 21:9, çözünürlük 2K, Nano Banana Pro)

> A wide, photorealistic, low-key macro photograph of two overlapping cold-rolled steel sheets joined by a straight, evenly spaced row of resistance spot welds that runs from the lower right of the frame toward the centre. Each spot weld is a small round, slightly indented mark about 5 mm across with a faint blue-gold heat-tint ring and a fine concentric texture; there are no weld beads, no seams, no arc-welding spatter and no welding torch. A low raking light from the right grazes the brushed metal grain and makes every indentation readable, while the left half of the frame falls into deep charcoal shadow so a white headline can sit there legibly. Graphite and steel-grey tones only, with a subtle deep burgundy wine-red reflection along the edge of the upper sheet. 100 mm macro lens at f/8, the nearest welds tack sharp with soft falloff behind. No people, no machines, no text, no lettering, no logos, no watermarks.

**Uygulama alanı: otomotiv yan sanayi** (ana sayfa; oran 4:3, çözünürlük 1K)

> A photorealistic industrial catalogue photograph of an automotive sub-supplier part: a stamped hat-section steel reinforcement bracket joined to a flat galvanized steel base plate by resistance spot welds, a neat evenly spaced row of welds along each of the two flanges. Each spot weld is a small round, slightly indented mark about 5 mm across with a faint blue-gold heat-tint ring; there are no weld beads, no seams and no arc-welding spatter. The part sits at a three-quarter angle on a seamless very light neutral grey background with comfortable margins on all sides. Soft diffused overhead light with a gentle reflection on the zinc surface. 100 mm macro lens at f/11, everything crisp, realistic metal texture. No people, no text, no labels, no logos, no watermarks.

**Uygulama alanı: beyaz eşya** (ana sayfa; oran 4:3, çözünürlük 1K)

> A photorealistic industrial catalogue photograph of the bare galvanized steel corner of a household appliance cabinet, such as a washing machine or oven body, before painting. The folded flange of the side panel overlaps the back panel and is joined to it by a straight, evenly spaced line of resistance spot welds. Each spot weld is a small round, slightly indented mark about 5 mm across with a faint blue-gold heat-tint ring; there are no weld beads, no seams and no arc-welding spatter. The cabinet corner is shown at a three-quarter angle on a seamless very light neutral grey background with comfortable margins. Soft diffused overhead light, subtle spangle pattern of the zinc coating visible. 100 mm macro lens at f/11, crisp detail. No people, no text, no labels, no logos, no watermarks.

**Uygulama alanı: metal mobilya** (ana sayfa; oran 4:3, çözünürlük 1K)

> A photorealistic industrial catalogue photograph of an unpainted cold-rolled steel drawer body for metal office furniture, lightly oiled with a soft blue-grey sheen. Its folded side wall overlaps the bottom panel and the two are joined by an evenly spaced line of resistance spot welds, with a small reinforcing angle bracket spot-welded into one corner. Each spot weld is a small round, slightly indented mark about 5 mm across with a faint blue-gold heat-tint ring; there are no weld beads, no seams and no arc-welding spatter. Shown at a three-quarter angle on a seamless very light neutral grey background with comfortable margins. Soft diffused overhead light. 100 mm macro lens at f/11, crisp detail. No people, no text, no labels, no logos, no watermarks.

**Uygulama alanı: tel ve hasır** (ana sayfa; oran 4:3, çözünürlük 1K)

> A photorealistic industrial catalogue photograph of a section of welded steel wire mesh panel: bright zinc-plated round steel wires crossing at right angles in a regular square grid, every crossing joined by a resistance weld where the two wires are slightly pressed into each other with a faint blue-gold heat tint at the joint. No weld beads, no filler metal and no arc-welding spatter. The mesh is shown at a gentle diagonal angle with shallow perspective on a seamless very light neutral grey background, the nearest crossings in sharp focus. Soft diffused overhead light. 100 mm macro lens at f/8. No people, no text, no labels, no logos, no watermarks.

**Uygulama alanı: çelik konstrüksiyon** (ana sayfa; oran 4:3, çözünürlük 1K)

> A photorealistic industrial catalogue photograph of a light-gauge steel construction connection: two cold-formed galvanized steel C-section profiles overlapping at a joint and reinforced with a flat galvanized gusset plate, the plate joined to both profiles by tidy clusters of resistance spot welds. Each spot weld is a small round, slightly indented mark about 5 mm across with a faint blue-gold heat-tint ring; there are no weld beads, no bolts, no seams and no arc-welding spatter. Shown at a three-quarter angle on a seamless very light neutral grey background with comfortable margins. Soft diffused overhead light. 100 mm macro lens at f/11, crisp detail. No people, no text, no labels, no logos, no watermarks.

**Hakkımızda: atölye** (img/atolye.webp; oran 16:9, çözünürlük 2K; galerideki geniş görsel)

> A photorealistic, low-key wide photograph of a clean, well-organised machine-building workshop where industrial resistance spot welding machines are built. In the foreground a sturdy dark steel workbench holds neatly arranged precision-machined copper electrode arms, electrode holders and a digital caliper, sharply in focus. Behind it, softly out of focus, bare anthracite-grey steel frame parts and folded sheet-metal panels rest on a sealed concrete floor between tall steel shelving with stacked sheet metal and parts bins. The left half of the frame is darker and calmer. Cool neutral overhead LED light, a warm pool of light on the copper parts and a subtle deep burgundy wine-red accent light from the side. 35 mm lens at f/4, shallow depth of field, crisp metal texture, palette of charcoal, steel grey and warm copper. No people, no hands, no faces, no text, no lettering, no brand names, no logos, no watermarks.

**Hakkımızda: elektrot ve kol işçiliği** (img/elektrot-isciligi.webp; oran 4:3, çözünürlük 1K)

> A photorealistic close-up of precision-machined copper alloy electrode arms and truncated-cone electrode caps for resistance spot welding machines, laid out in a neat diagonal row on a dark brushed steel workbench next to a micrometer and two hex keys. Fine lathe marks and a warm satin sheen on the copper; the nearest cap catches a soft rim light. The background falls into deep charcoal shadow. Low-key workshop lighting, warm copper against cool grey steel, with a faint deep burgundy reflection on the bench edge. 100 mm macro lens at f/8, tack sharp. No people, no hands, no faces, no text, no lettering, no brand names, no logos, no watermarks.

**Hakkımızda: kumanda panosu** (img/kumanda-panosu.webp; oran 4:3, çözünürlük 1K)

> A photorealistic close-up inside an open industrial electrical control cabinet during assembly in a machine workshop: neatly routed black and blue control wires in grey slotted cable ducts, DIN-rail contactors, terminal blocks and a heavy flat copper busbar, each wire end finished with a ferrule. The background falls into soft charcoal shadow. Cool neutral key light, warm reflection on the copper busbar and a subtle deep burgundy rim light. 50 mm lens at f/5.6, crisp detail, tidy professional workmanship. No people, no hands, no faces, no text, no lettering, no brand names, no logos, no watermarks.

### Yapay zekâ ile üretilmeyecek görseller

- **Ürün görselleri:** Gerçek makine fotoğrafı veya teknik çizim kullan. Yapay zekâyla üretilmiş bir makineyi firmanın ürünü gibi gösterme, alıcı yanılır.
- **Hakkımızda:** Ekip fotoğrafları gerçek olmalı. Atölye ve üretim görselleri kullanıcı kararıyla (25.12.2026) yapay zekâyla üretilir; firmanın ürünü sanılacak bitmiş makine ve insan yüzü içermez, sitede "Temsili görsel" notuyla gösterilir. Gerçek atölye fotoğrafı gelince onlar kullanılır.

Fotoğrafları WebP olarak kaydet, her birini mümkünse 250 KB altında tut. `width`, `height` ve açıklayıcı Türkçe `alt` yaz. Ekranın altında kalan görsellere `loading="lazy"` ekle, giriş görseline ekleme.

## 9. SEO

- Her sayfaya özgün `title` ve `meta description`, tek `h1`, sıralı başlıklar
- Hedef ifadeler: punta kaynak makinesi, ayaklı punta makinesi, askılı punta makinesi, punta kaynak makinesi üreticisi. Doğal geçsinler.
- Open Graph etiketleri ve paylaşım görseli
- `Organization` yapısal verisi, yalnızca doğrulanmış bilgilerle. Sahte puan veya yorum ekleme.
- `sitemap.xml`, `robots.txt` ve `canonical` için alan adı gerekir. Alan adı yoksa uydurma, eksik listesine yaz.

## 10. Çalışma sırası

1. Skill'leri kur, bu dosyayı ve mevcut kodu oku.
2. Bölüm 11'deki bilgileri kullanıcıya tek mesajda sor. Yanıt gelmeyenler için taslak alanla devam et.
3. `frontend-design` ile kısa bir tasarım planı çıkar: yerleşim, tipografi ölçeği, sitenin akılda kalacak tek öğesi. Planı kullanıcıya göster ve onayını al.
4. Ana sayfayı bitir, ekran görüntüsüyle kontrol et ve kullanıcıya göster.
5. Diğer sayfaları aynı dille tamamla.
6. SEO adımını uygula.
7. Bölüm 12'deki kontrolleri yap ve sonucu bildir.

## 11. Kullanıcıdan gereken bilgiler

- [ ] Telefon, WhatsApp, e-posta, adres
- [ ] Sosyal medya hesapları
- [ ] Logo (tercihen SVG)
- [ ] Makine ve atölye fotoğrafları
- [ ] Makine modelleri ve teknik değerleri
- [ ] Firma bilgisi: kuruluş yılı, üretim yeri, hizmet verilen sektörler, servis ve garanti koşulları
- [ ] Alan adı
- [ ] Beğenilen örnek siteler

## 12. Bitti demeden önce

Siteyi gerçek tarayıcıda açarak kontrol et:

- [ ] 360, 768 ve 1280 piksel genişlikte taşma, kesilen yazı veya yatay kaydırma yok
- [ ] Hamburger menü dokunarak ve klavyeyle açılıp kapanıyor, Escape ile kapanıyor
- [ ] Bütün bağlantılar çalışıyor, telefon ve WhatsApp bağlantıları doğru numaraya gidiyor
- [ ] Form: boş gönderme uyarı veriyor, dolu form doğru WhatsApp mesajını açıyor, Türkçe karakterler bozulmuyor
- [ ] Metin kontrastı en az 4.5:1, klavye odağı her yerde görünüyor
- [ ] JavaScript kapalıyken içerik okunuyor
- [ ] Tarayıcı konsolunda hata yok
- [ ] Lighthouse çalıştırılabiliyorsa mobilde dört başlıkta da 90 ve üzeri. Çalıştırılamıyorsa bunu söyle.
- [ ] Taslak kalan her alan kullanıcıya listelendi

Yapamadığın veya denemediğin kontrolü geçmiş gibi bildirme.
