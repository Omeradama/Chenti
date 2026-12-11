"use client";
import { useMemo, useState } from "react";
import type { Locale, Product, SiteContent } from "@/lib/types";
import { useCart } from "@/components/cart/CartContext";
import { t } from "@/lib/i18n";
import Decorations from "@/components/Decorations";
import LeafDivider from "./LeafDivider";

type SortKey = "featured" | "priceAsc" | "priceDesc" | "new";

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

  const sorted = useMemo(() => {
    const list = [...products];
    if (sort === "priceAsc") list.sort((a, b) => a.price - b.price);
    else if (sort === "priceDesc") list.sort((a, b) => b.price - a.price);
    else if (sort === "new") list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    return list;
  }, [products, sort]);

  const fmt = (n: number) => `₪${n.toFixed(2)}`;

  return (
    <section id="shop" style={{ background: "#faf3ee" }}>
      <Decorations index={5} />
      <div className="wrap">
        <div className="center" style={{ maxWidth: 600 }}>
          <LeafDivider />
          <div className="eyebrow" style={{ color: "var(--coral)" }}>{s.eyebrow}</div>
          <h2 className="section-title">{s.title}</h2>
          <p className="lead center">{s.lead}</p>
        </div>

        <div className="shop-toolbar">
          <div className="shop-sort">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              aria-label={t(locale, "shop.sortBy")}
            >
              <option value="featured">{t(locale, "shop.sortBy")}</option>
              <option value="priceAsc">{t(locale, "shop.sortPriceAsc")}</option>
              <option value="priceDesc">{t(locale, "shop.sortPriceDesc")}</option>
              <option value="new">{t(locale, "shop.sortNew")}</option>
            </select>
            <svg className="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
        </div>

        <div className="shop-cards">
          {sorted.map((p) => (
            <article className="card" key={p.id}>
              <div className="card-media">
                {p.isNew && p.available && <span className="card-tag">{t(locale, "product.new")}</span>}
                {p.imageUrl ? (
                  <img src={p.imageUrl} alt={p.name} loading="lazy" className={p.available ? "" : "dim"} />
                ) : null}
                {!p.available && <span className="card-soldlabel">{t(locale, "product.soldOut")}</span>}
              </div>
              <div className="card-body">
                <h3>{p.name}</h3>
                <div className="card-price">{fmt(p.price)}</div>
                <button
                  className="card-add"
                  disabled={!p.available}
                  onClick={() => add({ id: p.id, name: p.name, price: p.price, imageUrl: p.imageUrl })}
                >
                  {p.available ? `${t(locale, "cart.add")} +` : t(locale, "product.soldOut")}
                </button>
              </div>
            </article>
          ))}
        </div>

        <p className="shop-note">{s.note}</p>
      </div>
    </section>
  );
}
