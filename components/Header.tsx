"use client";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { Locale, SiteContent } from "@/lib/types";
import { t, locales } from "@/lib/i18n";
import { useCart } from "./cart/CartContext";

const NAV = ["studio", "chen", "experience", "dates", "gallery", "shop", "contact"] as const;
const ANCHOR: Record<string, string> = {
  studio: "about",
  chen: "chen",
  experience: "experience",
  dates: "dates",
  gallery: "gallery",
  shop: "shop",
  contact: "contact",
};

export default function Header({ site, locale }: { site: SiteContent; locale: Locale }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, open } = useCart();
  const pathname = usePathname();
  const router = useRouter();

  const other: Locale = locale === "he" ? "en" : "he";
  function switchLang() {
    const segments = pathname.split("/");
    if (locales.includes(segments[1] as Locale)) segments[1] = other;
    else segments.splice(1, 0, other);
    router.push(segments.join("/") || `/${other}`);
  }

  return (
    <header>
      <div className="wrap nav">
        <a href={`/${locale}#hero`} className="brand">
          <span className="logo">
            {site.logoUrl ? <img src={site.logoUrl} alt={`${site.brandName} ${site.brandSub}`} /> : null}
          </span>
          <span className="wm">
            {site.brandName}
            <small>{site.brandSub}</small>
          </span>
        </a>
        <nav className={`nav-links${menuOpen ? " open" : ""}`}>
          {NAV.map((key) => (
            <a key={key} href={`#${ANCHOR[key]}`} onClick={() => setMenuOpen(false)}>
              {t(locale, `nav.${key}`)}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="lang" onClick={switchLang}>
            {other.toUpperCase()}
          </button>
          <button className="cart-btn" onClick={open} aria-label={t(locale, "cart.aria")}>
            <svg className="icon" viewBox="0 0 24 24">
              <path d="M6 8h12l-1 12H7L6 8Z" />
              <path d="M9 8a3 3 0 0 1 6 0" />
            </svg>
            {count > 0 && <span className="cart-count">{count}</span>}
          </button>
          <button className="hamburger" aria-label={t(locale, "menu")} onClick={() => setMenuOpen((v) => !v)}>
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
