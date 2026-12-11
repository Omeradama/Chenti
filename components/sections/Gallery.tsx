"use client";
import { useState, useEffect } from "react";
import type { GalleryItem, SiteContent } from "@/lib/types";
import Decorations from "@/components/Decorations";
import LeafDivider from "./LeafDivider";

export default function Gallery({ site, gallery }: { site: SiteContent; gallery: GalleryItem[] }) {
  const s = site.sections.gallery;
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setLightbox(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = lightbox ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [lightbox]);

  return (
    <section id="gallery" style={{ background: "var(--paper-2)" }}>
      <Decorations index={4} />
      <div className="wrap">
        <div className="center" style={{ maxWidth: 600 }}>
          <LeafDivider />
          <div className="eyebrow">{s.eyebrow}</div>
          <h2 className="section-title">{s.title}</h2>
          <p className="lead center">{s.lead}</p>
        </div>

        <div className="gallery-masonry">
          {gallery.map((g, i) => (
            <div
              className="gal-item reveal"
              key={i}
              onClick={() => setLightbox(g.imageUrl)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setLightbox(g.imageUrl)}
              aria-label={g.alt || `תמונה ${i + 1}`}
            >
              <img src={g.imageUrl} alt={g.alt} loading="lazy" />
              <div className="gal-zoom">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
              </div>
              <div className="gal-overlay">
                {g.alt ? <span className="gal-cap">{g.alt}</span> : null}
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)} role="dialog" aria-modal="true">
          <button className="lb-close" onClick={() => setLightbox(null)} aria-label="סגור">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
          <img src={lightbox} alt="" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
}
