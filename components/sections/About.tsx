import type { SiteContent } from "@/lib/types";
import SectionHead from "@/components/ui/SectionHead";

/** Circular "stamp" with the studio name, slowly turning beside the arch. */
function Stamp() {
  return (
    <svg className="stamp" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <path id="stamp-circle" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
      </defs>
      <circle cx="100" cy="100" r="98" className="stamp-bg" />
      <text className="stamp-text" direction="ltr">
        <textPath href="#stamp-circle" startOffset="0" textLength="458" lengthAdjust="spacing">
          CHENTI · CERAMICS STUDIO · HANDMADE ·
        </textPath>
      </text>
      <g className="stamp-core" transform="translate(100 100)">
        <circle r="26" />
        <path d="M-9 4c0-9 4-15 9-15s9 6 9 15c0 6-4 9-9 9s-9-3-9-9Z" />
        <path d="M-6 -11h12" />
      </g>
    </svg>
  );
}

/** About the studio: text on the start side, an arched photo on the end. */
export function AboutStudio({ site }: { site: SiteContent }) {
  const a = site.studio;
  return (
    <section id="about" className="about">
      <div className="wrap about-grid">
        <div className="about-text">
          <SectionHead no="01" eyebrow={a.eyebrow} title={a.title} align="start" accent="green" />
          <p className="about-body reveal">{a.body}</p>
          <a href="#experience" className="link-line reveal">
            <span>{site.sections.experience.title}</span>
            <i aria-hidden="true" />
          </a>
        </div>
        <figure className="about-media">
          <div className="arch reveal reveal-img">
            {a.imageUrl ? <img src={a.imageUrl} alt={a.title} loading="lazy" /> : null}
          </div>
          <Stamp />
        </figure>
      </div>
    </section>
  );
}

/** About Chen: a pebble-shaped portrait on the start side, her words beside. */
export function AboutChen({ site }: { site: SiteContent }) {
  const a = site.chen;
  return (
    <section id="chen" className="about about-chen">
      <div className="wrap about-grid flip">
        <figure className="about-media">
          <div className="pebble-ring" aria-hidden="true" />
          <div className="pebble reveal reveal-img">
            {a.imageUrl ? <img src={a.imageUrl} alt={a.title} loading="lazy" /> : null}
          </div>
        </figure>
        <div className="about-text">
          <SectionHead no="02" eyebrow={a.eyebrow} title={a.title} align="start" />
          <p className="about-body reveal">{a.body}</p>
          <a href="#contact" className="link-line reveal">
            <span>{site.sections.contact.eyebrow}</span>
            <i aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
