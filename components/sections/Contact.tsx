import type { Locale, SiteContent } from "@/lib/types";
import { t } from "@/lib/i18n";
import LeafDivider from "./LeafDivider";

export default function Contact({ site, locale }: { site: SiteContent; locale: Locale }) {
  const s = site.sections.contact;
  const c = site.contact;
  const wa = `https://wa.me/${c.whatsapp}`;

  return (
    <section id="contact" className="contact-band">
      <div className="wrap">
        <div className="center" style={{ maxWidth: 600 }}>
          <LeafDivider />
          <div className="eyebrow" style={{ color: "var(--teal)" }}>{s.eyebrow}</div>
          <h2 className="section-title">{s.title}</h2>
        </div>
        <div className="contact-grid">
          <div className="contact-info">
            <div className="info-row">
              <span className="ico">
                <svg className="icon" viewBox="0 0 24 24">
                  <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </span>
              <div>
                <h3>{t(locale, "contact.studio")}</h3>
                <p>{c.address}</p>
              </div>
            </div>
            <div className="info-row">
              <span className="ico">
                <svg className="icon" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3.5 2" />
                </svg>
              </span>
              <div>
                <h3>{t(locale, "contact.hours")}</h3>
                <p>{c.hours}</p>
              </div>
            </div>
            <div className="info-row">
              <span className="ico">
                <svg className="icon" viewBox="0 0 24 24">
                  <path d="M21 12a8 8 0 0 1-11.5 7.2L4 20.5l1.3-5A8 8 0 1 1 21 12Z" />
                </svg>
              </span>
              <div>
                <h3>{t(locale, "contact.whatsapp")}</h3>
                <a href={wa} target="_blank" rel="noopener noreferrer">
                  {t(locale, "contact.whatsappCta")}
                </a>
              </div>
            </div>
            {c.phoneDisplay && (
              <div className="info-row">
                <span className="ico">
                  <svg className="icon" viewBox="0 0 24 24">
                    <path d="M6 3.5C6 3 6.5 2.5 7 2.5h2.2c.5 0 .9.3 1 .8l.9 3.4c.1.4 0 .8-.3 1.1L9.3 9.4a13 13 0 0 0 5.3 5.3l1.6-1.5c.3-.3.7-.4 1.1-.3l3.4.9c.5.1.8.5.8 1V17c0 .5-.5 1-1 1A15.5 15.5 0 0 1 6 3.5Z" />
                  </svg>
                </span>
                <div>
                  <h3>{t(locale, "contact.phone")}</h3>
                  <a href={`tel:+${c.whatsapp}`}>{c.phoneDisplay}</a>
                </div>
              </div>
            )}
            <div className="socials">
              {c.instagram && (
                <a href={c.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <svg className="icon" viewBox="0 0 24 24">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
              )}
              {c.facebook && (
                <a href={c.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <svg className="icon" viewBox="0 0 24 24">
                    <path d="M14 8.5h2.5M14 8.5c0-2 1-3 3-3M14 8.5V21M10 12h7" />
                  </svg>
                </a>
              )}
              <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <svg className="icon" viewBox="0 0 24 24">
                  <path d="M21 12a8 8 0 0 1-11.5 7.2L4 20.5l1.3-5A8 8 0 1 1 21 12Z" />
                </svg>
              </a>
            </div>
          </div>
          <div className="media contact-map">
            {c.mapEmbedUrl ? (
              <iframe src={c.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Map" />
            ) : (
              <div className="map-ph">{c.address}</div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
