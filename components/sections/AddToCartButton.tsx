"use client";
import { useCart } from "@/components/cart/CartContext";
import type { Locale, Product } from "@/lib/types";
import { t } from "@/lib/i18n";

export default function AddToCartButton({ product, locale }: { product: Product; locale: Locale }) {
  const { add } = useCart();
  const disabled = !product.available;
  return (
    <button
      className="add-btn"
      disabled={disabled}
      onClick={() => add({ id: product.id, name: product.name, price: product.price, imageUrl: product.imageUrl })}
    >
      {disabled ? t(locale, "product.soldOut") : <>{t(locale, "cart.add")}&nbsp;←</>}
    </button>
  );
}
