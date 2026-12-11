"use client";
import { useCart } from "./CartContext";
import type { Locale } from "@/lib/types";
import { t } from "@/lib/i18n";

const BagIcon = () => (
  <svg className="icon" viewBox="0 0 24 24">
    <path d="M6 8h12l-1 12H7L6 8Z" />
    <path d="M9 8a3 3 0 0 1 6 0" />
  </svg>
);

export default function CartDrawer({ locale }: { locale: Locale }) {
  const { items, total, isOpen, close, changeQty, remove, checkout } = useCart();

  return (
    <>
      <div className={`overlay${isOpen ? " open" : ""}`} onClick={close} />
      <aside className={`drawer${isOpen ? " open" : ""}`} aria-label={t(locale, "cart.aria")}>
        <div className="drawer-head">
          <h3>{t(locale, "cart.title")}</h3>
          <button className="drawer-close" onClick={close} aria-label={t(locale, "cart.close")}>
            <svg className="icon" viewBox="0 0 24 24">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div className="drawer-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <BagIcon />
              {t(locale, "cart.empty")}
              <br />
              {t(locale, "cart.emptyHint")}
            </div>
          ) : (
            items.map((i) => (
              <div className="cart-item" key={i.id}>
                <div className="thumb">{i.imageUrl ? <img src={i.imageUrl} alt="" /> : null}</div>
                <div className="ci-info">
                  <h4>{i.name}</h4>
                  <div className="ci-price">₪{i.price}</div>
                  <div className="qty">
                    <button onClick={() => changeQty(i.id, -1)} aria-label={t(locale, "cart.less")}>−</button>
                    <span>{i.qty}</span>
                    <button onClick={() => changeQty(i.id, 1)} aria-label={t(locale, "cart.more")}>+</button>
                  </div>
                </div>
                <button className="ci-remove" onClick={() => remove(i.id)}>
                  {t(locale, "cart.remove")}
                </button>
              </div>
            ))
          )}
        </div>
        <div className="drawer-foot">
          <div className="cart-total">
            <span>{t(locale, "cart.total")}</span>
            <span className="serif">₪{total}</span>
          </div>
          <button className="btn btn-primary" onClick={checkout} disabled={items.length === 0}>
            {t(locale, "cart.checkout")}
          </button>
          <p className="wa-hint">{t(locale, "cart.hint")}</p>
        </div>
      </aside>
    </>
  );
}
