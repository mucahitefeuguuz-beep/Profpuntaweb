# Profcu Punta: ürünler

Beş modelin teknik değerleri, avantaj maddeleri ve ürünlerle ilgili notlar. Ürün verisinin asıl kaynağı `js/urunler.js`; orası değişince bu dosya da güncellenir.

## Ürün özellikleri

Kaynak: `js/urunler.js` (30.12.2026). `[değer]` / `[birim]`: bilgi bekleniyor. "yok (null)": o özellik o üründe hiç gösterilmez. "(kartta)": ürün kartında ve detayın üstündeki 2×2 ızgarada da görünür; diğerleri yalnızca detay sayfasının teknik tablosunda. Hepsi "Ayaklı punta makinesi" kategorisinde.

| Özellik | Model 1 | Model 2 | Model 3 | Model 4 | Model 5 |
|---|---|---|---|---|---|
| Ad | PROFCU 60 kVA Dik Punta Kaynak Makinesi | PROFCU Dik Tip Punta Kaynak Makinesi | PROFCU Çift Pistonlu Alın Punta Kaynak Makinesi | PROFCU Özel Izgara Kaynak Makinesi | PROFCU Pedallı Punta Kaynak Makinesi |
| Ana sayfada | evet | hayır | evet | evet | hayır |
| Güç (kartta) | 60 kVA | 45 kVA | 60 kVA | 120 kVA | 10 / 20 / 30 kVA |
| Çalışma sistemi (kartta) | Pnömatik | Pnömatik | Çoklu pnömatik | Pnömatik | Ayak pedalı |
| Soğutma (kartta) | Su soğutmalı | Su soğutmalı | Su soğutmalı | Su soğutmalı | Su soğutmalı |
| Kontrol sistemi (kartta) | [değer] | Dijital | Tristör kontrollü | Dijital, tristör kontrollü | Dijital, 5 kademeli |
| Makine tipi | Elektronik punta kaynak makinesi | Elektronik punta kaynak makinesi | Pnömatik alın punta kaynak makinesi | Özel üretim | Mekanik / pedallı punta kaynak makinesi |
| Kaynak yöntemi | Noktasal direnç (punta) kaynağı | Noktasal direnç (punta) kaynağı | Alın kaynağı (uç uca) | DC kaynak | Noktasal direnç (punta) kaynağı |
| Kol boyu | 200–1000 mm | 250 mm | yok (null) | Özel | 450–1000 mm |
| Kaynak kapasitesi | 100 [birim] | 100 [birim] | 100 [birim] | 100 [birim] | 100 [birim] |
| Elektrot malzemesi | Zirkonyum ve berilyum | Zirkonyum ve berilyum | Zirkonyum ve berilyum | Zirkonyum ve berilyum | Zirkonyum, ayak basmalı |
| Besleme gerilimi | 380 V | 380 V | 380 V | [değer] | 380 V |
| Çalışma hava basıncı | 8 bar | 8 bar | 6–8 bar | [değer] | Gerekmez; isteğe göre pnömatik yapılır |
| Ağırlık | 255 kg | 250 kg | 250 kg | 450 kg | 180 kg |
| Açıklama | [Ürünün kısa tanıtımı: hangi parçalar ve hangi üretim adedi için uygun] | Sac, tel ve çeşitli metal parçaların üst üste bindirilerek birleştirilmesi için. | Tel, çubuk, boru veya profil gibi metal parçaların uç uca (alın alına) birleştirilmesi için. | [Ürünün kısa tanıtımı: hangi parçalar ve hangi üretim adedi için uygun] | İnce ve orta kalınlıktaki sac, tel, kafes, küçük profil ve metal parçaların üst üste bindirilerek birleştirilmesi için. |
| Fotoğraf | urun1-aci.webp | urun2-aci.webp, urun2-on.webp | urun3-aci.webp, urun3-on.webp | urun4-aci.webp, urun4-on.webp | urun5-aci.webp |

### Avantaj maddeleri (detay sayfası)

- **PROFCU 60 kVA Dik Punta Kaynak Makinesi:** [Avantaj 1] / [Avantaj 2] / [Avantaj 3]
- **PROFCU Dik Tip Punta Kaynak Makinesi:** Elektrot baskısı hava pistonuyla kontrollü olarak sağlanır. / Su soğutma, seri ve yoğun kaynakta aşırı ısınmayı önler. / Kaynak zamanı ve akımı dijital / elektronik kontrol ünitesinden ayarlanır.
- **PROFCU Çift Pistonlu Alın Punta Kaynak Makinesi:** Parçalar 2 dikey silindirle sabitlenir, 1 yatay silindirle birbirine bastırılır. / Bakır çeneler ve kablo sistemi su ile soğutulur. / Kaynak, mikroişlemcili ve tristör kontrollü panelden yönetilir.
- **PROFCU Özel Izgara Kaynak Makinesi:** Kaynak, dijital mikroişlemcili ve tristör kontrollü panelden yönetilir. / [Avantaj 2] / [Avantaj 3]
- **PROFCU Pedallı Punta Kaynak Makinesi:** Elektrot baskısı operatörün ayak pedalıyla mekanik olarak sağlanır; basınçlı hava gerekmez. / İsteğe göre pnömatik baskılı olarak da yapılır. / Kollar ve elektrot tutucular su ile soğutulur; yoğun kullanımda aşırı ısınmayı önler. / Uzun erişimli pirinç/bakır alaşımlı kaynak kolları ve değiştirilebilir bakır elektrot uçları. / Kaynak, sağ yan paneldeki 5 kademeli dijital mikroişlemcili kontrol ünitesinden ayarlanır.

### Ürünlerle ilgili notlar

- **Ürünler sayfası:** 5 ürün, hepsi kullanıcının gerçek fotoğraflarıyla (Model 1 ve 5 tek fotoğraf, Model 2–4 iki açı; Model 4 beş elektrot kafalı çerçeve gövdeli makine; Model 5 kırmızı gövdeli, ayak pedallı makine, 29.12.2026, `onecikan: false`). Fotoğrafı olmayan Model 6 `js/urunler.js` içinde yorum satırında, silinmedi. Yalnızca ayaklı kategori. Kartlar sırayla belirir. Filtre butonları tek kategori varken gizli, ikinci kategori eklenince kendiliğinden çıkar. Seçili filtre adreste kalır (`?kategori=`). "Teklif İste" formu model adıyla açar (`iletisim.html?urun=...`). Model adları ve değerleri kullanıcının verdiği bilgilerle (29.12.2026, Yapılacaklar 6). Her kartta "Detaylı Bilgi" ve "Teklif İste" var.
- **Ürün kartları ve detay sayfası yeniden tasarlandı (25.12.2026):** büyük stüdyo görselli kartlar, 2×2 değer ızgarası, ikinci açı hover'da, ürünler sayfası 2 sütun, telefonda yana kayan öne çıkan/benzer ürünler; detayda büyük galeri, sayaç ve kaydırma, güvence maddeleri, teknik föy tablosu (ayrıntı: tasarım sistemi, Görsel dil). Hakkımızda galerisi taslak yerine kullanıcının makine fotoğraflarıyla doldu; "Teklif Al" düğmesi "Ücretsiz Teklif Al" oldu. Orijinal fotoğraflar `img/orijinal/` klasörüne taşındı. Beş sayfa 360/768/1280 px, hareket açık/kapalı ve JavaScript kapalı kontrol edildi.
- **Ürün detay sayfası (`urun-detay.html`):** Tek şablon, `?id=` ile ürünü yükler. Görsel galerisi (büyük görsel, birden çok görsel varsa küçük önizlemeler), öne çıkan 4 değer, teknik özellikler tablosu, avantajlar listesi, model adı dolu gelen "Bu ürün için teklif al" formu, konusu model adıyla dolu "Sorunuz mu var? E-posta gönderin" bağlantısı ve altta 3 benzer ürün (önce aynı kategori). Sayfa başlığı ve açıklaması ürüne göre değişir. Geçersiz veya boş `id` için "Ürün bulunamadı" ekranı; JavaScript kapalıysa ürünler sayfasına yönlendiren yedek metin.
- **Ürün bilgileri durumu:** (`js/urunler.js`). **29.12.2026 beş modelin adı ve değerleri girildi (kullanıcının verdiği):** Model 1 "PROFCU 60 kVA Dik Punta Kaynak Makinesi", Model 2 "PROFCU Dik Tip Punta Kaynak Makinesi" (45 kVA), Model 3 "PROFCU Çift Pistonlu Alın Punta Kaynak Makinesi" (60 kVA, kol boyu yok: `null`), Model 4 "PROFCU Özel Izgara Kaynak Makinesi" (120 kVA, makine tipi "Özel üretim": kullanıcının kendi verisi, kategori yine ayaklı), Model 5 "PROFCU Pedallı Punta Kaynak Makinesi" (10 / 20 / 30 kVA). "Elektrot kuvveti" satırı kullanıcının verdiği değerler malzeme olduğu için "Elektrot malzemesi" oldu (kod `elektrot`). Kullanıcıya sorulanlar, cevap bekleniyor: kaynak kapasitesi "100" birimi (şimdilik "100 [birim]"); Model 4'ün besleme gerilimi ve hava basıncı (metinde "6-8" elektrot satırındaydı, yerleri kaymış görünüyordu, şimdilik `[değer]`); Model 5 kol boyu "450mm-1000m" → "450–1000 mm" yazıldı, doğrulat. Hâlâ boş: Model 1'in kontrol sistemi, Model 1 ve 4'ün açıklaması ve avantajları.
