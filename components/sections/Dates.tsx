import type { Locale, SiteContent, WorkshopDateItem } from "@/lib/types";
import { t } from "@/lib/i18n";
import Decorations from "@/components/Decorations";
import LeafDivider from "./LeafDivider";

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

  return (
    <section id="dates" className="dates-band">
      <Decorations index={3} />
      <div className="wrap">
        <div className="center" style={{ maxWidth: 600 }}>
          <LeafDivider />
          <div className="eyebrow" style={{ color: "var(--ochre)" }}>{s.eyebrow}</div>
          <h2 className="section-title">{s.title}</h2>
          <p className="lead center">{s.lead}</p>
        </div>
        <div className="date-list">
          {dates.map((d, i) => {
            const dt = d.dateISO ? new Date(d.dateISO) : null;
            const day = dt ? new Intl.DateTimeFormat(tag, { day: "2-digit" }).format(dt) : "—";
            const month = dt ? new Intl.DateTimeFormat(tag, { month: "long" }).format(dt) : "";
            const details = [d.note, d.time, d.price].filter(Boolean).join(" · ");
            const msg = `${t(locale, "register.greeting")}\n${d.title} — ${day} ${month}`;
            const href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`;
            return (
              <div className="date-row reveal" key={i}>
                <div className="date-chip">
                  <b>{day}</b>
                  <span>{month}</span>
                </div>
                <div className="date-info">
                  <h3>{d.title}</h3>
                  {details && <p>{details}</p>}
                </div>
                {d.soldOut ? (
                  <span className="date-soldout">{t(locale, "date.soldOut")}</span>
                ) : (
                  <a className="btn btn-ghost" href={href} target="_blank" rel="noopener noreferrer">
                    {t(locale, "date.register")}
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
