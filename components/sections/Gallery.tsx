"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryItem, Locale, SiteContent } from "@/lib/types";
import { t } from "@/lib/i18n";
import Carousel from "@/components/Carousel";
import SectionHead from "@/components/ui/SectionHead";

const PER_SPREAD = 5;

export default function Gallery({
  site,
  gallery,
  locale,
}: {
  site: SiteContent;
  gallery: GalleryItem[];
  locale: Locale;
}) {
  const s = site.sections.gallery;
  const total = gallery.length;
  const [index, setIndex] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);
  const rtl = locale === "he";

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (d: 1 | -1) => setIndex((i) => (i === null ? i : (i + d + total) % total)),
    [total]
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      // In Hebrew the "next" photo is to the left.
      else if (e.key === "ArrowLeft") step(rtl ? 1 : -1);
      else if (e.key === "ArrowRight") step(rtl ? -1 : 1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, step, rtl]);

  const current = index === null ? null : gallery[index];

  // Photos are laid out as magazine-style "spreads" of up to 5: one hero
  // image plus smaller ones, in a layout that changes from spread to spread.
  const spreads: GalleryItem[][] = [];
  for (let k = 0; k < total; k += PER_SPREAD) spreads.push(gallery.slice(k, k + PER_SPREAD));

  return (
    <section id="gallery" className="gallery">
      <div className="wrap">
        <SectionHead no="06" eyebrow={s.eyebrow} title={s.title} lead={s.lead} accent="ochre" />

        <Carousel
          className="gallery-carousel"
          label={s.title}
          prevLabel={t(locale, "carousel.prev")}
          nextLabel={t(locale, "carousel.next")}
        >
          {spreads.map((group, si) => (
            <div
              className={`gal-spread n${group.length} v${si % 3}`}
              key={si}
            >
              {group.map((g, j) => {
                const i = si * PER_SPREAD + j;
                return (
                  <button
                    type="button"
                    className={`gal-tile a${j}`}
                    key={i}
                    onClick={() => setIndex(i)}
                    aria-label={g.alt || `${t(locale, "gallery.photo")} ${i + 1}`}
                  >
                    <span className="gal-photo">
                      <img src={g.imageUrl} alt={g.alt} loading="lazy" />
                      <span className="gal-shade" aria-hidden="true" />
                      <span className="gal-no">№ {String(i + 1).padStart(2, "0")}</span>
                      <span className="gal-zoom" aria-hidden="true">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                        </svg>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </Carousel>
      </div>

      {current && index !== null && (
        <div
          className="lightbox"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={s.title}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) < 50) return;
            // Swipe left = forward in LTR, back in RTL.
            step((dx < 0) !== rtl ? 1 : -1);
          }}
        >
          <button className="lb-close" onClick={close} aria-label={t(locale, "cart.close")}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          {total > 1 && (
            <>
              <button
                className="lb-nav lb-prev"
                onClick={(e) => { e.stopPropagation(); step(-1); }}
                aria-label={t(locale, "carousel.prev")}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button
                className="lb-nav lb-next"
                onClick={(e) => { e.stopPropagation(); step(1); }}
                aria-label={t(locale, "carousel.next")}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </>
          )}

          <figure className="lb-figure" onClick={(e) => e.stopPropagation()}>
            <span className="lb-mat">
              <img key={index} src={current.imageUrl} alt={current.alt} />
            </span>
            <figcaption className="lb-caption">
              {current.alt ? <span>{current.alt}</span> : null}
              <span className="lb-count">{index + 1} / {total}</span>
            </figcaption>
          </figure>

          {/* Warm the cache for the neighbours so flipping is instant. */}
          <div hidden>
            <img src={gallery[(index + 1) % total].imageUrl} alt="" />
            <img src={gallery[(index - 1 + total) % total].imageUrl} alt="" />
          </div>
        </div>
      )}
    </section>
  );
}
