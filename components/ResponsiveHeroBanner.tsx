// Ana sayfa girişi: tek section içinde üst menü, arka plan görseli, koyu geçiş, rozet, başlık ve düğmeler.
// Menü görselin üstünde şeffaf durur; sayfa kayınca düz koyu zemine geçer ve ekranın üstünde kalır.
// Arka plan (fotoğraf/video) ve kaydırma hareketi dışarıdan gelir: vitrin-kaynak/src/Hero.jsx.
// Menü ve logo düğmesini js/main.js ile js/ana-bolumler.js çalıştırır: hazır HTML'de de, React inmeden de açılırlar.
// Görünüm ve animate-fade-slide-in-1..4: css/ana-sayfa.css, 2. ve 4. bölüm. Derleme: vitrin-kaynak/ içinde "npm run build".
import type { ReactNode, Ref } from "react";

export type NavLink = {
  label: string;
  href: string;
  isActive?: boolean;
};

export type ResponsiveHeroBannerProps = {
  ref?: Ref<HTMLElement>;
  /** Beyaz yazılı logo; koyu zemin içindir */
  logoUrl: string;
  logoWidth: number;
  logoHeight: number;
  logoLabel: string;
  navLinks: NavLink[];
  ctaButtonText: string;
  ctaButtonHref: string;
  /** Yalnızca telefondaki menü panelinin altında görünür */
  mobileMenuExtra?: ReactNode;

  /** Arka planı dolduran fotoğraf/video; kaydırma hareketi de bu katmanların üzerindedir */
  background: ReactNode;
  /** "İçeriğe geç" bağlantısının hedefi: menüden sonra gelen bölüm */
  contentId?: string;

  badgeLabel?: string;
  badgeText?: string;
  title: string;
  titleLine2?: string;
  description?: string;
  primaryButtonText: string;
  primaryButtonHref: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
};

export function ResponsiveHeroBanner({
  ref,
  logoUrl,
  logoWidth,
  logoHeight,
  logoLabel,
  navLinks,
  ctaButtonText,
  ctaButtonHref,
  mobileMenuExtra,
  background,
  contentId,
  badgeLabel,
  badgeText,
  title,
  titleLine2,
  description,
  primaryButtonText,
  primaryButtonHref,
  secondaryButtonText,
  secondaryButtonHref,
}: ResponsiveHeroBannerProps) {
  // Aynı resim iki kez durur: biri simgeyi, biri yazıyı gösterir; logoya basınca yazı simgeye katlanır
  const logo = { src: logoUrl, width: logoWidth, height: logoHeight, alt: "" };
  return (
    <section className="hero koyu" ref={ref}>
      <header className="header">
        <div className="kap header-ic">
          <button className="logo logo-dugme" type="button" aria-expanded="true" aria-label={logoLabel}>
            <span className="logo-maske"><span className="logo-ic">
              <img className="logo-simge" {...logo} />
              <span className="logo-yazi"><img {...logo} /></span>
            </span></span>
          </button>
          <button className="menu-btn" type="button" aria-label="Menüyü aç" aria-expanded="false" aria-controls="menu"><span /></button>
          <nav className="menu" id="menu" aria-label="Ana menü">
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}><a href={link.href} aria-current={link.isActive ? "page" : undefined}>{link.label}</a></li>
              ))}
            </ul>
            <a className="btn btn-ana" href={ctaButtonHref}>
              {ctaButtonText}
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7H17V17M7 17L17 7" /></svg>
            </a>
            {mobileMenuExtra}
          </nav>
        </div>
      </header>

      <div className="hero-sahne" id={contentId} tabIndex={-1}>
        {background}
        <div className="hero-perde" aria-hidden="true" />
        <div className="kap hero-metin">
          {badgeText && (
            <div className="hero-rozet animate-fade-slide-in-1">
              {badgeLabel && <span>{badgeLabel}</span>} {badgeText}
            </div>
          )}
          <h1 className="animate-fade-slide-in-2">
            <span>{title}</span>
            {titleLine2 && <> <span>{titleLine2}</span></>}
          </h1>
          {description && <p className="animate-fade-slide-in-3">{description}</p>}
          <div className="btn-grup animate-fade-slide-in-4">
            <a className="btn btn-ana" href={primaryButtonHref}>
              {primaryButtonText}
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12H19M12 5L19 12L12 19" /></svg>
            </a>
            {secondaryButtonText && secondaryButtonHref && (
              <a className="btn btn-cizgi" href={secondaryButtonHref}>{secondaryButtonText}</a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ResponsiveHeroBanner;
