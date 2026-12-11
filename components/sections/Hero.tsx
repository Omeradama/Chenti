import type { SiteContent } from "@/lib/types";
import { HERO_SPIRAL } from "@/lib/spiral";

const HERO_OVERLAY =
  "linear-gradient(165deg,rgba(207,154,63,.78) 0%,rgba(111,78,52,.86) 42%,rgba(47,79,60,.76) 100%)";

export default function Hero({ site }: { site: SiteContent }) {
  const bg = site.hero.imageUrl
    ? { backgroundImage: `${HERO_OVERLAY}, url(${site.hero.imageUrl})`, backgroundSize: "cover", backgroundPosition: "center" }
    : { backgroundImage: HERO_OVERLAY };

  return (
    <section className="hero" id="hero" style={bg}>
      <svg className="botanical bot-bl" viewBox="0 0 180 360" aria-hidden="true"><use href="#branch" /></svg>
      <svg className="botanical bot-tr" viewBox="0 0 180 360" aria-hidden="true"><use href="#branch" /></svg>
      <svg className="botanical bot-tl" viewBox="0 0 110 220" aria-hidden="true"><use href="#sprig" /></svg>
      <svg className="botanical bot-br" viewBox="0 0 110 220" aria-hidden="true"><use href="#sprig" /></svg>
      <div className="wrap hero-inner">
        <svg className="hero-spiral" viewBox="0 0 100 100" aria-hidden="true">
          <path d={HERO_SPIRAL} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <span className="hero-tag">{site.hero.eyebrow}</span>
        <h1>
          {site.hero.title} <em>{site.hero.titleEmphasis}</em>
        </h1>
        <p>{site.hero.subtitle}</p>
        <div className="hero-cta">
          <a href="#dates" className="btn btn-primary">{site.hero.ctaPrimary}</a>
          <a href="#shop" className="btn btn-ghost">{site.hero.ctaSecondary}</a>
        </div>
      </div>
    </section>
  );
}
