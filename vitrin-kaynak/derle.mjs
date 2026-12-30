// Ana sayfanın React bölümünü derler. Çalıştırma: bu klasörde "npm run build".
//   1. src/istemci.jsx  → ../js/ana-vitrin.js (tek dosya; hosting'e yalnızca bu gider)
//   2. Aynı bileşenlerin hazır HTML'i → ../index.html, "ana-vitrin" ve "alan-destesi" işaretleri arasına
// Kart destesi bileşeni site kökündedir: ../components/CardStack.tsx
// Başka hiçbir sayfaya dokunmaz.
import { build } from "esbuild";
import { readFile, rm, stat, writeFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import { pathToFileURL } from "node:url";
import path from "node:path";
import vm from "node:vm";

const burasi = import.meta.dirname;
const site = path.join(burasi, "..");
// nodePaths: ../components/ bu klasörün dışında olduğu için paketleri buradan bulur
const ortak = { bundle: true, jsx: "automatic", nodePaths: [path.join(burasi, "node_modules")], define: { "process.env.NODE_ENV": '"production"' }, logLevel: "warning" };

const cikti = path.join(site, "js/ana-vitrin.js");
const gecici = path.join(burasi, ".sunucu-gecici.mjs");
await Promise.all([
  build({ ...ortak, entryPoints: [path.join(burasi, "src/istemci.jsx")], outfile: cikti, format: "iife", minify: true, target: "es2020", legalComments: "eof" }),
  build({ ...ortak, entryPoints: [path.join(burasi, "src/sunucu.jsx")], outfile: gecici, format: "esm", platform: "node", packages: "external" }),
]);

let sonuc;
let medya;
try {
  const [urunler, hero] = await Promise.all(["js/urunler.js", "js/hero-medya.js"].map((d) => readFile(path.join(site, d), "utf8")));
  const veri = vm.runInNewContext(`${urunler}\n${hero}\n;({ HERO_MEDYA, URUNLER, URUN_KATEGORILERI, URUN_OZELLIKLERI })`);
  medya = veri.HERO_MEDYA;
  sonuc = (await import(pathToFileURL(gecici))).hazirla(veri);
} finally {
  await rm(gecici, { force: true });
}

function arasinaYaz(metin, ad, icerik) {
  const desen = new RegExp(`(<!-- ${ad}:basla[^>]*-->)[\\s\\S]*?([ \\t]*<!-- ${ad}:bitir -->)`);
  if (!desen.test(metin)) throw new Error(`index.html içinde "${ad}:basla / ${ad}:bitir" işaretleri bulunamadı`);
  return metin.replace(desen, (_, bas, son) => `${bas}\n${icerik}\n${son}`);
}

const sayfa = path.join(site, "index.html");
let html = await readFile(sayfa, "utf8");
html = arasinaYaz(html, "hero-on-yukleme", [
  `  <link rel="preload" as="image" href="${medya.gorselMobil}" media="(max-width: 899.98px)" fetchpriority="high">`,
  `  <link rel="preload" as="image" href="${medya.gorsel}" media="(min-width: 900px)" fetchpriority="high">`,
].join("\n"));
html = arasinaYaz(html, "ana-vitrin", `    <div id="ana-vitrin" data-imza="${sonuc.imza}">${sonuc.html}</div>`);
html = arasinaYaz(html, "alan-destesi", `      <div id="alan-destesi" data-imza="${sonuc.alan.imza}">${sonuc.alan.html}</div>`);
await writeFile(sayfa, html);

const js = await readFile(cikti);
console.log(`js/ana-vitrin.js: ${((await stat(cikti)).size / 1024).toFixed(0)} KB (gzip ${(gzipSync(js).length / 1024).toFixed(0)} KB), ${sonuc.adet} model, index.html güncellendi`);
