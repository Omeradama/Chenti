import type { Locale, SiteContent, Workshop } from "@/lib/types";
import { t } from "@/lib/i18n";
import SectionHead from "@/components/ui/SectionHead";
import WorkshopIcon from "./WorkshopIcon";

/** Accent colours the cards cycle through, taken from the studio's palette. */
const TONES = ["green", "coral", "teal", "ochre"] as const;

/**
 * The workshops as a grid of tinted cards. Everything is visible at once:
 * the title, the full description and a WhatsApp link that already names the
 * workshop, so there is nothing hidden behind a click.
 */
export default function Experience({
  site,
  workshops,
  locale,
}: {
  site: SiteContent;
  workshops: Workshop[];
  locale: Locale;
}) {
  const s = site.sections.experience;
  const wa = (title: string) =>
    `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(`${t(locale, "ws.msg")}: ${title}`)}`;

  return (
    <section id="experience" className="workshops">
      <div className="wrap">
        <SectionHead no="03" eyebrow={s.eyebrow} title={s.title} lead={s.lead} accent="teal" />
        <div className="ws-grid">
          {workshops.map((w, i) => (
            <article className={`ws-card tone-${TONES[i % TONES.length]} reveal`} key={i}>
              <div className="ws-card-top">
                <span className="ws-icon" aria-hidden="true">
                  <WorkshopIcon name={w.icon} />
                </span>
                <span className="ws-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="ws-title">{w.title}</h3>
              <p className="ws-desc">{w.description}</p>
              <a className="ws-cta" href={wa(w.title)} target="_blank" rel="noopener noreferrer">
                <span>{t(locale, "ws.cta")}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
