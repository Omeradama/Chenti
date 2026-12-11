import type { SiteContent } from "@/lib/types";
import Decorations from "@/components/Decorations";

/** About the studio — image on the right, text on the left (reverse split). */
export function AboutStudio({ site }: { site: SiteContent }) {
  const a = site.studio;
  return (
    <section id="about" style={{ background: "var(--ochre-soft)" }}>
      <Decorations index={0} />
      <div className="wrap split reverse">
        <div className="body reveal">
          <div className="eyebrow">{a.eyebrow}</div>
          <h2 className="section-title">{a.title}</h2>
          <p className="lead">{a.body}</p>
          <a href="#experience" className="link-arrow" style={{ marginTop: 28 }}>
            {site.sections.experience.title}&nbsp;←
          </a>
        </div>
        <div className="media reveal">
          {a.imageUrl ? <img src={a.imageUrl} alt={a.title} /> : null}
        </div>
      </div>
    </section>
  );
}

/** About Chen — image on the left, text on the right. */
export function AboutChen({ site }: { site: SiteContent }) {
  const a = site.chen;
  return (
    <section id="chen" style={{ background: "var(--coral-soft)" }}>
      <Decorations index={1} />
      <div className="wrap split">
        <div className="media reveal">{a.imageUrl ? <img src={a.imageUrl} alt={a.title} /> : null}</div>
        <div className="body reveal">
          <div className="eyebrow" style={{ color: "var(--coral)" }}>{a.eyebrow}</div>
          <h2 className="section-title">{a.title}</h2>
          <p className="lead">{a.body}</p>
          <a href="#contact" className="link-arrow" style={{ marginTop: 28 }}>
            {site.sections.contact.eyebrow}&nbsp;←
          </a>
        </div>
      </div>
    </section>
  );
}
