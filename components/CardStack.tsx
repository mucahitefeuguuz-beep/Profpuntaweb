// Kart sırası: bütün kartlar yan yana ve eksiksiz durur; hiçbir kart diğerinin üstüne binmez, gizlenmez, kırpılmaz.
// Dar ekranda (collapseQuery) kartlar alt alta gelir ve yalnızca seçilenin ayrıntısı açılır.
// Ana sayfadaki "Uygulama alanları" kullanır (vitrin-kaynak/src/UygulamaAlanlari.jsx). Görünüm: css/ana-sayfa.css, 7b.
// Derleme: vitrin-kaynak/ içinde "npm run build". Bu klasör yayına gitmez (.vercelignore).
import * as React from "react";

export type CardStackItem = {
  id: string | number;
};

export type CardState = {
  /** Ayrıntı görünüyor mu? Geniş ekranda bütün kartlarda true */
  open: boolean;
  /** Dar ekran: kartın başlığı, onu açan düğme olmalıdır */
  collapsible: boolean;
  /** Dar ekranda kartı açar, öncekini kapatır */
  select: () => void;
};

export type CardStackProps<T extends CardStackItem> = {
  items: T[];
  /** Sıranın ekran okuyucudaki adı */
  label: string;
  /** Dar ekranda açık başlayan kart */
  initialIndex?: number;
  /** Bu medya sorgusunda kartlar alt alta gelir ve tek tek açılır */
  collapseQuery?: string;
  renderCard: (item: T, state: CardState) => React.ReactNode;
};

function useMedia(query: string | undefined) {
  return React.useSyncExternalStore(
    (notify) => {
      if (!query) return () => {};
      const list = window.matchMedia(query);
      list.addEventListener("change", notify);
      return () => list.removeEventListener("change", notify);
    },
    () => (query ? window.matchMedia(query).matches : false),
    () => false,
  );
}

export function CardStack<T extends CardStackItem>({ items, label, initialIndex = 0, collapseQuery, renderCard }: CardStackProps<T>) {
  const collapsible = useMedia(collapseQuery);
  const [active, setActive] = React.useState(initialIndex);
  const root = React.useRef<HTMLUListElement>(null);

  // Üstteki kart kapanınca açılan kart yukarı kayar; ekranın dışında kaldıysa geri getirilir
  const firstRun = React.useRef(true);
  React.useEffect(() => {
    if (!firstRun.current) root.current?.children[active]?.scrollIntoView({ block: "nearest" });
    firstRun.current = false;
  }, [active]);

  return (
    <ul className="yigin" ref={root} aria-label={label}>
      {items.map((item, i) => (
        <li key={item.id} className="yigin-kart" data-aktif={i === active || undefined}>
          {renderCard(item, { open: !collapsible || i === active, collapsible, select: () => setActive(i) })}
        </li>
      ))}
    </ul>
  );
}
