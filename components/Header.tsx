"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { Locale, SiteContent } from "@/lib/types";
import { t, locales } from "@/lib/i18n";
import { useCart } from "./cart/CartContext";

const NAV = ["studio", "chen", "experience", "dates", "shop", "gallery", "contact"] as const;
const ANCHOR: Record<string, string> = {
  studio: "about",
  chen: "chen",
  experience: "experience",
  dates: "dates",
  shop: "shop",
  gallery: "gallery",
  contact: "contact",
};

/**
 * Transparent over the hero photo, then a soft paper bar once you scroll.
 * Slides away while scrolling down and returns on the way up. On phones the
 * menu opens as a full-screen page of large links.
 */
export default function Header({ site, locale }: { site: SiteContent; locale: Locale }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const { count, open } = useCart();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      if (y > 500 && y > lastY.current + 4) setHidden(true);
      else if (y < lastY.current - 4 || y < 500) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", menuOpen);
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const other: Locale = locale === "he" ? "en" : "he";
  function switchLang() {
    const segments = pathname.split("/");
    if (locales.includes(segments[1] as Locale)) segments[1] = other;
    else segments.splice(1, 0, other);
    router.push(segments.join("/") || `/${other}`);
  }

  const cls = ["site-header", solid ? "is-solid" : "", hidden && !menuOpen ? "is-hidden" : "", menuOpen ? "is-menu" : ""]
    .filter(Boolean)
    .join(" ");
  const tab = menuOpen ? 0 : -1;

  return (
    <header className={cls}>
      <div className="wrap nav">
        {/* The hand-drawn logo as a single-colour mark: it takes the header's
            text colour, so it reads white over the photo and brown on paper. */}
        <a
          href={`/${locale}#hero`}
          className="brand"
          aria-label={`${site.brandName} ${site.brandSub}`}
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-mark" aria-hidden="true" />
        </a>

        <nav className="nav-links" aria-label={t(locale, "menu")}>
          {NAV.map((key) => (
            <a key={key} href={`#${ANCHOR[key]}`}>
              {t(locale, `nav.${key}`)}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="lang" onClick={switchLang} lang={other}>
            {other.toUpperCase()}
          </button>
          <button className="cart-btn" onClick={open} aria-label={t(locale, "cart.aria")}>
            <svg className="icon" viewBox="0 0 24 24">
              <path d="M6 8h12l-1 12H7L6 8Z" />
              <path d="M9 8a3 3 0 0 1 6 0" />
            </svg>
            {count > 0 && <span className="cart-count">{count}</span>}
          </button>
          <button
            className={`hamburger${menuOpen ? " x" : ""}`}
            aria-label={t(locale, "menu")}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`mobile-menu${menuOpen ? " open" : ""}`} aria-hidden={!menuOpen}>
        <nav>
          {NAV.map((key, i) => (
            <a
              key={key}
              href={`#${ANCHOR[key]}`}
              onClick={() => setMenuOpen(false)}
              style={{ transitionDelay: menuOpen ? `${120 + i * 55}ms` : "0ms" }}
              tabIndex={tab}
            >
              <span className="mm-no">{String(i + 1).padStart(2, "0")}</span>
              {t(locale, `nav.${key}`)}
            </a>
          ))}
        </nav>
        <div className="mm-foot">
          {site.contact.phoneDisplay ? (
            <a href={`tel:+${site.contact.whatsapp}`} tabIndex={tab}>
              {site.contact.phoneDisplay}
            </a>
          ) : null}
          {site.contact.instagram ? (
            <a href={site.contact.instagram} target="_blank" rel="noopener noreferrer" tabIndex={tab}>
              Instagram
            </a>
          ) : null}
        </div>
      </div>
    </header>
  );
}
