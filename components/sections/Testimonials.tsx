"use client";
import { useState } from "react";
import type { Locale, SiteContent, Testimonial } from "@/lib/types";
import { t as tr } from "@/lib/i18n";
import Carousel from "@/components/Carousel";
import SectionHead from "@/components/ui/SectionHead";

/** Quotes longer than this get clamped with a "read more" toggle. */
const LONG = 190;

function Quote({ item, locale }: { item: Testimonial; locale: Locale }) {
  const [open, setOpen] = useState(false);
  const long = item.quote.length > LONG;
  const initial = item.author.trim().charAt(0);
  return (
    <figure className="testi-card">
      <span className="testi-mark" aria-hidden="true">&rdquo;</span>
      <blockquote className={`testi-text${long && !open ? " clamped" : ""}`}>{item.quote}</blockquote>
      {long && (
        <button type="button" className="testi-more" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {open ? tr(locale, "testi.less") : tr(locale, "testi.more")}
        </button>
      )}
      <figcaption className="testi-who">
        <span className="testi-avatar" aria-hidden="true">{initial}</span>
        <span>
          <span className="testi-name">{item.author}</span>
          {item.location ? <span className="testi-loc">{item.location}</span> : null}
        </span>
      </figcaption>
    </figure>
  );
}

export default function Testimonials({
  site,
  testimonials,
  locale,
}: {
  site: SiteContent;
  testimonials: Testimonial[];
  locale: Locale;
}) {
  const s = site.sections.testimonials;
  return (
    <section className="testi-band" id="testimonials">
      <div className="wrap">
        <SectionHead no="07" eyebrow={s.eyebrow} title={s.title} tone="dark" />
        <Carousel
          className="testi-carousel"
          tone="dark"
          label={s.title}
          prevLabel={tr(locale, "carousel.prev")}
          nextLabel={tr(locale, "carousel.next")}
          autoplayMs={7000}
        >
          {testimonials.map((item, i) => (
            <Quote item={item} locale={locale} key={i} />
          ))}
        </Carousel>
      </div>
    </section>
  );
}
