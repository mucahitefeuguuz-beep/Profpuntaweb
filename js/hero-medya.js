/* ==========================================================
   ANA SAYFA GİRİŞ MEDYASI (hero) - yalnızca burayı değiştirin.

   Videoya geçmek için: dosyayı assets/media/ klasörüne koyun ve video satırına yolunu yazın:
     video: "assets/media/hero.mp4",
   gorsel satırları kalsın: video inene kadar, telefonda veri tasarrufunda ve
   "hareketi azalt" açıkken fotoğraf görünür.

   video       : Sessiz, 8-15 saniye, MP4 (H.264), en fazla 4 MB. Boşsa yalnızca fotoğraf gösterilir.
   videoMobil  : 900 px altındaki ekranlar için dikey/küçük sürüm (en fazla 1,5 MB). Boşsa video kullanılır.
   gorsel      : 900 px ve üstündeki fotoğraf. gorselMobil: altındaki fotoğraf.
   alt         : Fotoğrafı anlatan cümle.

   gorsel, gorselMobil veya alt değişirse ilk açılış hızı için vitrin-kaynak klasöründe
   "npm run build" çalıştırın (index.html içindeki hazır HTML yenilenir).
   ========================================================== */
const HERO_MEDYA = {
  video: "",
  videoMobil: "",
  gorsel: "assets/media/hero-profcu-dark-macro.webp",
  gorselMobil: "assets/media/hero-profcu-dark-macro-mobil.webp",
  alt: "Temsili görsel: işlenmiş koyu gri metal katmanların yakın çekimi, birinin üstünde ince bordo bir çizgi",
};
