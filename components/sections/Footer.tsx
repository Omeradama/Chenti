import type { Locale, SiteContent } from "@/lib/types";
import { t } from "@/lib/i18n";

const LINKS = ["studio", "experience", "gallery", "shop", "contact"] as const;
const ANCHOR: Record<string, string> = {
  studio: "about",
  experience: "experience",
  gallery: "gallery",
  shop: "shop",
  contact: "contact",
};

export default function Footer({ site, locale }: { site: SiteContent; locale: Locale }) {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <span className="wm">
              {site.brandName} {site.brandSub}
            </span>
            <p>{site.footerTagline}</p>
          </div>
          <nav className="foot-links">
            {LINKS.map((key) => (
              <a key={key} href={`#${ANCHOR[key]}`}>
                {t(locale, `nav.${key}`)}
              </a>
            ))}
          </nav>
        </div>
        <div className="foot-bottom">
          © {new Date().getFullYear()} {site.brandName} {site.brandSub} · {t(locale, "rights")}
        </div>
      </div>
    </footer>
  );
}
