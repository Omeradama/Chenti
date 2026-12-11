import type { SiteContent, Testimonial } from "@/lib/types";

export default function Testimonials({
  site,
  testimonials,
}: {
  site: SiteContent;
  testimonials: Testimonial[];
}) {
  const s = site.sections.testimonials;
  return (
    <section className="testi-band">
      <div className="wrap">
        <div className="center" style={{ maxWidth: 600 }}>
          <div className="eyebrow">{s.eyebrow}</div>
          <h2 className="section-title">{s.title}</h2>
        </div>
        <div className="testi-grid">
          {testimonials.map((t, i) => (
            <div className="testi reveal" key={i}>
              <span className="quote">&rdquo;</span>
              <p>{t.quote}</p>
              <div className="who">
                — {t.author}
                {t.location ? `, ${t.location}` : ""}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
