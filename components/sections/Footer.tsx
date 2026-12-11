import type { Locale, SiteContent } from "@/lib/types";
import { t } from "@/lib/i18n";

const LINKS = ["studio", "experience", "shop", "gallery", "contact"] as const;
const ANCHOR: Record<string, string> = {
  studio: "about",
  experience: "experience",
  shop: "shop",
  gallery: "gallery",
  contact: "contact",
};

export default function Footer({ site, locale }: { site: SiteContent; locale: Locale }) {
  const c = site.contact;
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-col foot-brand">
            <p className="foot-tag">{site.footerTagline}</p>
            {c.address ? <p className="foot-muted">{c.address}</p> : null}
          </div>
          <nav className="foot-col foot-links" aria-label="Footer">
            {LINKS.map((key) => (
              <a key={key} href={`#${ANCHOR[key]}`}>
                {t(locale, `nav.${key}`)}
              </a>
            ))}
          </nav>
          <div className="foot-col foot-contact">
            <span className="foot-label">{t(locale, "footer.follow")}</span>
            {c.instagram ? (
              <a href={c.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            ) : null}
            <a href={`https://wa.me/${c.whatsapp}`} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            {c.phoneDisplay ? (
              <a href={`tel:+${c.whatsapp}`} dir="ltr">
                {c.phoneDisplay}
              </a>
            ) : null}
          </div>
        </div>

        <a href="#hero" className="foot-word" aria-label={`${site.brandName} · ${t(locale, "footer.top")}`}>
          <span className="foot-mark" aria-hidden="true" />
        </a>

        <div className="foot-bottom">
          <span>
            © {new Date().getFullYear()} {site.brandName} {site.brandSub} · {t(locale, "rights")}
          </span>
          <a href="#hero" className="foot-up">
            {t(locale, "footer.top")} ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
