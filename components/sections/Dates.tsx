import type { Locale, SiteContent, WorkshopDateItem } from "@/lib/types";
import { t } from "@/lib/i18n";
import SectionHead from "@/components/ui/SectionHead";

/**
 * A dark "booking" band. Shows upcoming dates as tickets when the studio has
 * published some; otherwise invites people to book a time that suits them.
 */
export default function Dates({
  site,
  dates,
  locale,
}: {
  site: SiteContent;
  dates: WorkshopDateItem[];
  locale: Locale;
}) {
  const s = site.sections.dates;
  const tag = locale === "he" ? "he-IL" : "en-US";
  const whatsapp = site.contact.whatsapp;
  const bookHref = `https://wa.me/${whatsapp}?text=${encodeURIComponent(t(locale, "register.greeting"))}`;

  return (
    <section id="dates" className="dates">
      <div className="wrap">
        <SectionHead no="04" eyebrow={s.eyebrow} title={s.title} lead={s.lead} tone="dark" />

        {dates.length ? (
          <div className="date-list">
            {dates.map((d, i) => {
              const dt = d.dateISO ? new Date(d.dateISO) : null;
              const day = dt ? new Intl.DateTimeFormat(tag, { day: "2-digit" }).format(dt) : "—";
              const month = dt ? new Intl.DateTimeFormat(tag, { month: "long" }).format(dt) : "";
              const details = [d.note, d.time, d.price].filter(Boolean).join(" · ");
              const msg = `${t(locale, "register.greeting")}\n${d.title} — ${day} ${month}`;
              const href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`;
              return (
                <div className="ticket reveal" key={i}>
                  <div className="ticket-date">
                    <b>{day}</b>
                    <span>{month}</span>
                  </div>
                  <div className="ticket-info">
                    <h3>{d.title}</h3>
                    {details && <p>{details}</p>}
                  </div>
                  {d.soldOut ? (
                    <span className="ticket-soldout">{t(locale, "date.soldOut")}</span>
                  ) : (
                    <a className="btn btn-light" href={href} target="_blank" rel="noopener noreferrer">
                      {t(locale, "date.register")}
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="dates-empty reveal">
            <p className="dates-empty-title">{t(locale, "dates.emptyTitle")}</p>
            {site.contact.hours ? <p className="dates-empty-hours">{site.contact.hours}</p> : null}
            <a className="btn btn-light" href={bookHref} target="_blank" rel="noopener noreferrer">
              {t(locale, "dates.emptyCta")}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
