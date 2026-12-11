"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale, Product, SiteContent } from "@/lib/types";
import { useCart } from "@/components/cart/CartContext";
import { t } from "@/lib/i18n";
import SectionHead from "@/components/ui/SectionHead";

type SortKey = "featured" | "priceAsc" | "priceDesc" | "new";
type FilterKey = "all" | "available" | "new";

/** Soft background tints the product tiles cycle through. */
const TONES = ["sand", "sage", "clay", "mist"] as const;

const BagIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z" />
    <path d="M9 10V7a3 3 0 0 1 6 0v3" />
  </svg>
);

/** How many pieces show at first, and how many each "show more" adds. */
const PAGE = 8;

const PERKS = [
  {
    key: "hand",
    icon: <path d="M12 21c4.4 0 7-2.7 7-6.5 0-2.6-1.4-4.6-3.2-6L14 6.8V4.5a1.5 1.5 0 0 0-3 0v4.8l-1.6-1.2a1.6 1.6 0 0 0-2 2.5L11 14M5 15a7 7 0 0 0 7 6" />,
  },
  {
    key: "whatsapp",
    icon: <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19l-4 1ZM9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a3.6 3.6 0 0 1-1.8-1.8l.8-1-1-2L9 9.5Z" />,
  },
  {
    key: "ship",
    icon: <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm10 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />,
  },
] as const;

export default function Shop({
  site,
  products,
  locale,
}: {
  site: SiteContent;
  products: Product[];
  locale: Locale;
}) {
  const s = site.sections.shop;
  const { add } = useCart();
  const [sort, setSort] = useState<SortKey>("featured");
  const [filter, setFilter] = useState<FilterKey>("all");
  const [limit, setLimit] = useState(PAGE);
  // Index (into `shown`) of the piece open in the full-size photo viewer.
  const [zoom, setZoom] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);
  const rtl = locale === "he";

  const counts = useMemo(
    () => ({
      all: products.length,
      available: products.filter((p) => p.available).length,
      new: products.filter((p) => p.isNew).length,
    }),
    [products]
  );

  const shown = useMemo(() => {
    let list = [...products];
    if (filter === "available") list = list.filter((p) => p.available);
    else if (filter === "new") list = list.filter((p) => p.isNew);
    if (sort === "priceAsc") list.sort((a, b) => a.price - b.price);
    else if (sort === "priceDesc") list.sort((a, b) => b.price - a.price);
    else if (sort === "new") list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    // Sold-out pieces always go last, so the grid opens with what can be bought.
    return list.sort((a, b) => Number(b.available) - Number(a.available));
  }, [products, sort, filter]);

  const closeZoom = useCallback(() => setZoom(null), []);
  const stepZoom = useCallback(
    (d: 1 | -1) => setZoom((i) => (i === null ? i : (i + d + shown.length) % shown.length)),
    [shown.length]
  );

  useEffect(() => {
    if (zoom === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeZoom();
      // In Hebrew the "next" piece is to the left.
      else if (e.key === "ArrowLeft") stepZoom(rtl ? 1 : -1);
      else if (e.key === "ArrowRight") stepZoom(rtl ? -1 : 1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [zoom, closeZoom, stepZoom, rtl]);

  const zoomed = zoom === null ? null : shown[zoom];

  const fmt = (n: number) => `₪${Number.isInteger(n) ? n : n.toFixed(2)}`;
  const filters: FilterKey[] = ["all", "available", "new"];

  return (
    <section id="shop" className="shop">
      <div className="wrap">
        <SectionHead no="05" eyebrow={s.eyebrow} title={s.title} lead={s.lead} accent="green" />

        <div className="shop-toolbar">
          <div className="shop-filters" role="group" aria-label={t(locale, "shop.filter")}>
            {filters
              .filter((f) => f === "all" || counts[f] > 0)
              .map((f) => (
                <button
                  key={f}
                  type="button"
                  className="chip"
                  aria-pressed={filter === f}
                  onClick={() => {
                    setFilter(f);
                    setLimit(PAGE);
                  }}
                >
                  {t(locale, `shop.filter.${f}`)}
                  <span className="chip-count">{counts[f]}</span>
                </button>
              ))}
          </div>
          <div className="shop-sort">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              aria-label={t(locale, "shop.sortBy")}
            >
              <option value="featured">{t(locale, "shop.sortDefault")}</option>
              <option value="priceAsc">{t(locale, "shop.sortPriceAsc")}</option>
              <option value="priceDesc">{t(locale, "shop.sortPriceDesc")}</option>
              <option value="new">{t(locale, "shop.sortNew")}</option>
            </select>
            <svg className="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
        </div>

        {shown.length ? (
          <div className="shop-grid">
            {shown.slice(0, limit).map((p, i) => (
              <article className={`pcard tone-${TONES[i % TONES.length]}${p.available ? "" : " is-sold"}`} key={p.id}>
                <div className="pcard-media">
                  {p.imageUrl ? (
                    <button
                      type="button"
                      className="pcard-zoom"
                      onClick={() => setZoom(i)}
                      aria-label={`${t(locale, "shop.zoom")}: ${p.name}`}
                    >
                      <img src={p.imageUrl} alt={p.name} loading="lazy" />
                      <span className="pcard-zoom-icon" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="11" cy="11" r="6.5" />
                          <path d="M20 20l-4.2-4.2M11 8.5v5M8.5 11h5" />
                        </svg>
                      </span>
                    </button>
                  ) : null}
                  <div className="pcard-badges">
                    {p.isNew && p.available && <span className="badge badge-new">{t(locale, "product.new")}</span>}
                    {!p.available && <span className="badge badge-sold">{t(locale, "product.soldOut")}</span>}
                  </div>
                </div>
                <div className="pcard-body">
                  <div className="pcard-head">
                    <h3>{p.name}</h3>
                    <span className="pcard-price">{fmt(p.price)}</span>
                  </div>
                  {p.description ? <p className="pcard-desc">{p.description}</p> : null}
                  <button
                    type="button"
                    className="pcard-add"
                    disabled={!p.available}
                    onClick={() => add({ id: p.id, name: p.name, price: p.price, imageUrl: p.imageUrl })}
                  >
                    {p.available ? (
                      <>
                        <BagIcon />
                        {t(locale, "cart.add")}
                      </>
                    ) : (
                      t(locale, "product.soldOut")
                    )}
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : null}
        {shown.length > limit ? (
          <div className="shop-more">
            <button type="button" className="btn btn-ghost" onClick={() => setLimit((n) => n + PAGE)}>
              {t(locale, "shop.more")}
              <span className="shop-more-count">{shown.length - limit}</span>
            </button>
          </div>
        ) : null}
        {shown.length ? null : (
          <p className="shop-empty">{t(locale, "shop.empty")}</p>
        )}

        <ul className="shop-perks">
          {PERKS.map((k) => (
            <li key={k.key} className={`perk perk-${k.key}`}>
              <span className="perk-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  {k.icon}
                </svg>
              </span>
              <span>
                <strong>{t(locale, `shop.perk.${k.key}`)}</strong>
                <small>{t(locale, `shop.perk.${k.key}.sub`)}</small>
              </span>
            </li>
          ))}
        </ul>

        {s.note ? <p className="shop-note">{s.note}</p> : null}
      </div>

      {zoomed && zoom !== null && (
        <div
          className="lightbox"
          onClick={closeZoom}
          role="dialog"
          aria-modal="true"
          aria-label={zoomed.name}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) < 50) return;
            // Swipe left = forward in LTR, back in RTL.
            stepZoom((dx < 0) !== rtl ? 1 : -1);
          }}
        >
          <button className="lb-close" onClick={closeZoom} aria-label={t(locale, "cart.close")} autoFocus>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          {shown.length > 1 && (
            <>
              <button
                className="lb-nav lb-prev"
                onClick={(e) => { e.stopPropagation(); stepZoom(-1); }}
                aria-label={t(locale, "carousel.prev")}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button
                className="lb-nav lb-next"
                onClick={(e) => { e.stopPropagation(); stepZoom(1); }}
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
              <img key={zoomed.id} src={zoomed.imageUrl} alt={zoomed.name} />
            </span>
            <figcaption className="lb-product">
              <span className="lb-product-name">{zoomed.name}</span>
              <span className="lb-product-price">{fmt(zoomed.price)}</span>
              <button
                type="button"
                className="lb-product-add"
                disabled={!zoomed.available}
                onClick={() => {
                  add({ id: zoomed.id, name: zoomed.name, price: zoomed.price, imageUrl: zoomed.imageUrl });
                  closeZoom();
                }}
              >
                {zoomed.available ? (
                  <>
                    <BagIcon />
                    {t(locale, "cart.add")}
                  </>
                ) : (
                  t(locale, "product.soldOut")
                )}
              </button>
            </figcaption>
          </figure>

          {/* Warm the cache for the neighbours so flipping is instant. */}
          <div hidden>
            <img src={shown[(zoom + 1) % shown.length].imageUrl} alt="" />
            <img src={shown[(zoom - 1 + shown.length) % shown.length].imageUrl} alt="" />
          </div>
        </div>
      )}
    </section>
  );
}
