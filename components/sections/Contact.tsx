import type { Locale, SiteContent } from "@/lib/types";
import { t } from "@/lib/i18n";
import SectionHead from "@/components/ui/SectionHead";

export default function Contact({ site, locale }: { site: SiteContent; locale: Locale }) {
  const s = site.sections.contact;
  const c = site.contact;
  const wa = `https://wa.me/${c.whatsapp}`;
  // No map link saved in the Studio? Build one from the address.
  const q = encodeURIComponent(c.address || "");
  const mapSrc = c.mapEmbedUrl || (c.address ? `https://maps.google.com/maps?q=${q}&z=13&hl=${locale}&output=embed` : "");
  const directions = c.address ? `https://www.google.com/maps/search/?api=1&query=${q}` : "";
  let igHandle = "Instagram";
  try {
    const part = new URL(c.instagram).pathname.split("/").filter(Boolean)[0];
    if (part) igHandle = `@${part}`;
  } catch {}

  return (
    <section id="contact" className="contact">
      <div className="wrap contact-grid">
        <div className="contact-text">
          <SectionHead no="08" eyebrow={s.eyebrow} title={s.title} align="start" accent="green" />

          <a className="wa-big reveal" href={wa} target="_blank" rel="noopener noreferrer">
            <span className="wa-ico" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="icon">
                <path d="M21 12a8 8 0 0 1-11.5 7.2L4 20.5l1.3-5A8 8 0 1 1 21 12Z" />
              </svg>
            </span>
            <span>{t(locale, "contact.cta")}</span>
            <i aria-hidden="true" />
          </a>

          <dl className="contact-list reveal">
            {c.address ? (
              <div>
                <dt>{t(locale, "contact.studio")}</dt>
                <dd>
                  {c.address}
                  {directions ? (
                    <a className="contact-sub" href={directions} target="_blank" rel="noopener noreferrer">
                      {t(locale, "contact.directions")}
                    </a>
                  ) : null}
                </dd>
              </div>
            ) : null}
            {c.hours ? (
              <div>
                <dt>{t(locale, "contact.hours")}</dt>
                <dd>{c.hours}</dd>
              </div>
            ) : null}
            {c.phoneDisplay ? (
              <div>
                <dt>{t(locale, "contact.phone")}</dt>
                <dd>
                  <a href={`tel:+${c.whatsapp}`} dir="ltr">
                    {c.phoneDisplay}
                  </a>
                </dd>
              </div>
            ) : null}
            {c.instagram ? (
              <div>
                <dt>{t(locale, "contact.instagram")}</dt>
                <dd>
                  <a href={c.instagram} target="_blank" rel="noopener noreferrer" dir="ltr">
                    {igHandle}
                  </a>
                </dd>
              </div>
            ) : null}
            {c.email ? (
              <div>
                <dt>{t(locale, "contact.email")}</dt>
                <dd>
                  <a href={`mailto:${c.email}`}>{c.email}</a>
                </dd>
              </div>
            ) : null}
          </dl>
        </div>

        <div className="contact-map reveal reveal-img">
          {mapSrc ? (
            <iframe src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" title={c.address || "Map"} />
          ) : null}
        </div>
      </div>
    </section>
  );
}
