// Yelpaze gibi açılan kart destesi. Ana sayfadaki "Uygulama alanları" kullanır (vitrin-kaynak/src/UygulamaAlanlari.jsx).
// Derleme: vitrin-kaynak/ içinde "npm run build". Bu klasör yayına gitmez (.vercelignore); görünüm css/ana-sayfa.css, 7b.
import * as React from "react";
import { AnimatePresence, LazyMotion, domMax, m, useReducedMotion } from "framer-motion";

export type CardStackItem = {
  id: string | number;
  title: string;
  description?: string;
  imageSrc?: string;
  /** Verilirse noktaların yanında yeni sekmede açılan bir bağlantı çıkar */
  href?: string;
};

export type CardStackProps<T extends CardStackItem> = {
  items: T[];
  /** Destenin ekran okuyucudaki adı */
  label: string;
  /** Açılışta öndeki kart */
  initialIndex?: number;
  /** Aynı anda görünen kart sayısı (tek sayı önerilir) */
  maxVisible?: number;

  /** Kart ölçüsü: piksel (520) veya herhangi bir CSS uzunluğu ("min(30rem, 78vw)", "var(--kart-en)") */
  cardWidth?: number | string;
  cardHeight?: number | string;
  /** Kartların üst üste binme oranı (0-0.8) */
  overlap?: number;
  /** Yelpazenin bir yandaki toplam açısı (derece) */
  spreadDeg?: number;

  /** Derinlik */
  perspectivePx?: number;
  depthPx?: number;
  tiltXDeg?: number;

  /** Öndeki kartın vurgusu */
  activeLiftPx?: number;
  activeScale?: number;
  inactiveScale?: number;

  /** Hareket */
  springStiffness?: number;
  springDamping?: number;

  /** Davranış */
  loop?: boolean;
  autoAdvance?: boolean;
  intervalMs?: number;
  pauseOnHover?: boolean;

  showDots?: boolean;
  className?: string;
  onChangeIndex?: (index: number, item: T) => void;
  /** Kartın içeriği. Verilmezse fotoğraf, başlık ve açıklama gösterilir */
  renderCard?: (item: T, state: { active: boolean }) => React.ReactNode;
};

const cssLength = (v: number | string) => (typeof v === "number" ? `${v}px` : v);

function wrapIndex(n: number, len: number) {
  if (len <= 0) return 0;
  return ((n % len) + len) % len;
}

/** Öndeki karttan i. karta en kısa yol: sağdakiler artı, soldakiler eksi */
function signedOffset(i: number, active: number, len: number, loop: boolean) {
  const raw = i - active;
  if (!loop || len <= 1) return raw;
  const alt = raw > 0 ? raw - len : raw + len;
  return Math.abs(alt) < Math.abs(raw) ? alt : raw;
}

export function CardStack<T extends CardStackItem>({
  items,
  label,
  initialIndex = 0,
  maxVisible = 7,
  cardWidth = 520,
  cardHeight = 320,
  overlap = 0.48,
  spreadDeg = 48,
  perspectivePx = 1100,
  depthPx = 140,
  tiltXDeg = 12,
  activeLiftPx = 22,
  activeScale = 1.03,
  inactiveScale = 0.94,
  springStiffness = 280,
  springDamping = 28,
  loop = true,
  autoAdvance = false,
  intervalMs = 2800,
  pauseOnHover = true,
  showDots = true,
  className,
  onChangeIndex,
  renderCard,
}: CardStackProps<T>) {
  const reduceMotion = useReducedMotion();
  const len = items.length;

  const [selected, setSelected] = React.useState(() => wrapIndex(initialIndex, len));
  const active = wrapIndex(selected, len); // liste kısalırsa da geçerli kalır
  const [paused, setPaused] = React.useState(false);
  // Hazır HTML'de kapalı kart yoktur: JavaScript çalışmazsa bütün kartların bağlantısı kullanılabilir
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  const root = React.useRef<HTMLDivElement>(null);
  const pressX = React.useRef(0);
  const refocus = React.useRef("");

  const maxOffset = Math.max(0, Math.floor(maxVisible / 2));
  const stepDeg = maxOffset > 0 ? spreadDeg / maxOffset : 0;
  // Kartın kendi genişliğinin yüzdesi: kart ekrana göre daralınca aralık da kendiliğinden daralır
  const stepPercent = (1 - Math.min(Math.max(overlap, 0), 0.8)) * 100;

  const go = (to: number) => {
    if (!loop && (to < 0 || to >= len)) return;
    setSelected(wrapIndex(to, len));
  };

  const firstRun = React.useRef(true);
  React.useEffect(() => {
    // Klavyeyle kart değişince eski kart kapanır; odak kaybolmasın diye yeni kartın aynı yerine taşınır
    if (refocus.current) root.current?.querySelector<HTMLElement>(refocus.current)?.focus({ preventScroll: true });
    refocus.current = "";
    if (firstRun.current) firstRun.current = false;
    else onChangeIndex?.(active, items[active]!);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  React.useEffect(() => {
    if (!autoAdvance || reduceMotion || len < 2 || (pauseOnHover && paused)) return undefined;
    const id = window.setTimeout(() => go(active + 1), Math.max(700, intervalMs));
    return () => window.clearTimeout(id);
  });

  if (!len) return null;

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    refocus.current = (e.target as Element).closest(".yigin-kart")
      ? ".yigin-kart[data-aktif] :is(a, button)"
      : ".yigin-nokta[aria-current]";
    go(active + step);
  };

  const activeItem = items[active]!;

  return (
    <LazyMotion features={domMax}>
      <div
        ref={root}
        className={className ? `yigin ${className}` : "yigin"}
        role="group"
        aria-label={label}
        style={{ "--yigin-en": cssLength(cardWidth), "--yigin-boy": cssLength(cardHeight) } as React.CSSProperties}
        onKeyDown={onKeyDown}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="yigin-sahne" style={{ perspective: `${perspectivePx}px` }}>
          <AnimatePresence initial={false}>
            {items.map((item, i) => {
              const off = signedOffset(i, active, len, loop);
              const abs = Math.abs(off);
              if (abs > maxOffset) return null;

              const isActive = off === 0;
              const closed = mounted && !isActive;
              const pose = {
                x: isActive ? 0 : `${off * stepPercent}%`,
                y: abs * 10 - (isActive ? activeLiftPx : 0), // uzaklaştıkça hafifçe aşağı iner
                z: -abs * depthPx,
                rotateZ: off * stepDeg,
                rotateX: isActive ? 0 : tiltXDeg,
                scale: isActive ? activeScale : inactiveScale,
              };

              return (
                <m.div
                  key={item.id}
                  className="yigin-kart"
                  data-aktif={isActive || undefined}
                  aria-hidden={closed || undefined}
                  style={{ zIndex: 100 - abs }}
                  initial={reduceMotion ? false : { ...pose, y: pose.y + 40, opacity: 0 }}
                  animate={{ ...pose, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: springStiffness, damping: springDamping }}
                  onClick={isActive ? undefined : () => go(i)}
                  // Sürükleyip bırakınca oluşan tıklama kartın bağlantısını açmasın (klavyede detail 0'dır)
                  onPointerDownCapture={(e) => { pressX.current = e.clientX; }}
                  onClickCapture={(e) => {
                    if (e.detail === 0 || Math.abs(e.clientX - pressX.current) < 6) return;
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  {...(isActive && len > 1 && {
                    drag: "x" as const,
                    dragConstraints: { left: 0, right: 0 },
                    dragElastic: 0.18,
                    onDragEnd: (_e: unknown, { offset, velocity }: { offset: { x: number }; velocity: { x: number } }) => {
                      const width = root.current?.querySelector<HTMLElement>(".yigin-kart")?.offsetWidth ?? 520;
                      const threshold = Math.min(160, width * 0.22);
                      if (offset.x > threshold || velocity.x > 650) go(active - 1);
                      else if (offset.x < -threshold || velocity.x < -650) go(active + 1);
                    },
                  })}
                >
                  {/* inert: arkadaki kartın bağlantısı sekme sırasına girmez, tıklama karta düşer ve onu öne getirir */}
                  <div className="yigin-ic" inert={closed}>
                    {renderCard ? renderCard(item, { active: isActive }) : <DefaultFanCard item={item} />}
                  </div>
                </m.div>
              );
            })}
          </AnimatePresence>
        </div>

        <span className="gizli" role="status">{activeItem.title}</span>

        {showDots && (
          <div className="yigin-alt">
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                className="yigin-nokta"
                aria-label={`${item.title} kartını göster`}
                aria-current={i === active || undefined}
                onClick={() => go(i)}
              />
            ))}
            {activeItem.href && (
              <a className="yigin-link" href={activeItem.href} target="_blank" rel="noreferrer" aria-label={`${activeItem.title} (yeni sekmede açılır)`}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 13V20H4V4H11M15 4H20V9M20 4L11 13" /></svg>
              </a>
            )}
          </div>
        )}
      </div>
    </LazyMotion>
  );
}

function DefaultFanCard({ item }: { item: CardStackItem }) {
  return (
    <div className="yigin-foto">
      {item.imageSrc && <img src={item.imageSrc} alt="" draggable={false} loading="lazy" decoding="async" />}
      <div>
        <h3>{item.title}</h3>
        {item.description && <p>{item.description}</p>}
      </div>
    </div>
  );
}
