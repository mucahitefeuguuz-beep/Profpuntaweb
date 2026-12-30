import { useSyncExternalStore } from "react";

// Sunucuda (derlemede) ve ilk çizimde false döner: hazır HTML her cihazda aynı, hareketsiz ve eksiksizdir.
export function useMedya(sorgu) {
  return useSyncExternalStore(
    (haber) => {
      const m = matchMedia(sorgu);
      m.addEventListener("change", haber);
      return () => m.removeEventListener("change", haber);
    },
    () => matchMedia(sorgu).matches,
    () => false,
  );
}

// css/ana-sayfa.css içindeki sticky kurallarıyla aynı sorgu: ikisi birlikte değişmeli
export const HAREKETLI = "(min-width: 900px) and (prefers-reduced-motion: no-preference)";
export const AZALT = "(prefers-reduced-motion: reduce)";
export const FARELI = "(min-width: 900px) and (hover: hover) and (pointer: fine)";
