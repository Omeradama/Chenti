import type { Locale, SiteContent } from "@/lib/types";
import { t } from "@/lib/i18n";

/**
 * Full-screen photo with no colour wash, just a soft shade at the bottom for
 * the type. The title rises in line by line once the loader has lifted (CSS
 * handles the timing: see .hero-anim in globals.css).
 */
export default function Hero({ site, locale }: { site: SiteContent; locale: Locale }) {
  const h = site.hero;
  const d = (s: string) => ({ ["--d" as string]: s });
  return (
    <section className="hero" id="hero">
      <div className="hero-media" aria-hidden="true">
        {h.imageUrl ? <img src={h.imageUrl} alt="" fetchPriority="high" /> : null}
      </div>
      <div className="hero-shade" aria-hidden="true" />

      <div className="wrap hero-inner">
        <span className="hero-tag hero-anim" style={d("0s")}>
          {h.eyebrow}
        </span>
        <h1>
          <span className="h1-line">
            <span className="hero-anim hero-rise" style={d(".12s")}>
              {h.title}
            </span>
          </span>
          {h.titleEmphasis ? (
            <span className="h1-line">
              <em className="hero-anim hero-rise" style={d(".26s")}>
                {h.titleEmphasis}
              </em>
            </span>
          ) : null}
        </h1>
        <div className="hero-foot hero-anim" style={d(".5s")}>
          <p>{h.subtitle}</p>
          <div className="hero-cta">
            <a href="#experience" className="btn btn-light">
              {h.ctaPrimary}
            </a>
            <a href="#shop" className="btn btn-line-light">
              {h.ctaSecondary}
            </a>
          </div>
        </div>
      </div>

      <a href="#about" className="hero-scroll hero-anim" style={d(".8s")}>
        <span>{t(locale, "hero.scroll")}</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}
