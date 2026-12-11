import type { Locale } from "./types";

export const locales: Locale[] = ["he", "en"];
export const defaultLocale: Locale = "he";

export function isValidLocale(value: string): value is Locale {
  return (locales as string[]).includes(value);
}

export function dir(locale: Locale): "rtl" | "ltr" {
  return locale === "he" ? "rtl" : "ltr";
}

/** Static UI strings that aren't part of the editable CMS content. */
export const dictionaries: Record<Locale, Record<string, string>> = {
  he: {
    "nav.studio": "הסטודיו",
    "nav.chen": "חן",
    "nav.experience": "הסדנאות",
    "nav.dates": "מועדים",
    "nav.gallery": "גלריה",
    "nav.shop": "חנות",
    "nav.contact": "צרו קשר",
    "cart.title": "העגלה שלי",
    "cart.empty": "העגלה ריקה",
    "cart.emptyHint": "הוסיפו כלים מהחנות",
    "cart.total": "סך הכל",
    "cart.checkout": "שליחת הזמנה בוואטסאפ",
    "cart.hint": "ההזמנה תיפתח בוואטסאפ · התשלום בביט בתיאום אישי",
    "cart.remove": "הסרה",
    "cart.add": "הוספה לסל",
    "cart.aria": "עגלת קניות",
    "cart.close": "סגירה",
    "product.soldOut": "אזל מהמלאי",
    "product.new": "חדש",
    "shop.sortBy": "מיין לפי",
    "shop.sortDefault": "מומלצים",
    "shop.sortPriceAsc": "מחיר: מהנמוך לגבוה",
    "shop.sortPriceDesc": "מחיר: מהגבוה לנמוך",
    "shop.sortNew": "חדש ביותר",
    "date.register": "להרשמה",
    "date.soldOut": "אזל",
    "contact.studio": "הסטודיו",
    "contact.hours": "שעות פעילות",
    "contact.whatsapp": "וואטסאפ",
    "contact.whatsappCta": "שלחו הודעה ←",
    "contact.phone": "טלפון",
    "menu": "תפריט",
    "rights": "כל הזכויות שמורות",
    "order.greeting": "היי! אשמח להזמין מהחנות של Chenti:",
    "order.total": "סך הכל",
    "register.greeting": "היי! אשמח להירשם לסדנה:",
  },
  en: {
    "nav.studio": "Studio",
    "nav.chen": "Chen",
    "nav.experience": "Workshops",
    "nav.dates": "Dates",
    "nav.gallery": "Gallery",
    "nav.shop": "Shop",
    "nav.contact": "Contact",
    "cart.title": "My cart",
    "cart.empty": "Your cart is empty",
    "cart.emptyHint": "Add pieces from the shop",
    "cart.total": "Total",
    "cart.checkout": "Send order via WhatsApp",
    "cart.hint": "Your order opens in WhatsApp · payment by Bit, arranged personally",
    "cart.remove": "Remove",
    "cart.add": "Add to cart",
    "cart.aria": "Shopping cart",
    "cart.close": "Close",
    "product.soldOut": "Out of stock",
    "product.new": "NEW",
    "shop.sortBy": "Sort by",
    "shop.sortDefault": "Featured",
    "shop.sortPriceAsc": "Price: low to high",
    "shop.sortPriceDesc": "Price: high to low",
    "shop.sortNew": "Newest",
    "date.register": "Register",
    "date.soldOut": "Sold out",
    "contact.studio": "The studio",
    "contact.hours": "Opening hours",
    "contact.whatsapp": "WhatsApp",
    "contact.whatsappCta": "Send a message →",
    "contact.phone": "Phone",
    "menu": "Menu",
    "rights": "All rights reserved",
    "order.greeting": "Hi! I'd love to order from Chenti's shop:",
    "order.total": "Total",
    "register.greeting": "Hi! I'd love to register for a workshop:",
  },
};

export function t(locale: Locale, key: string): string {
  return dictionaries[locale][key] ?? dictionaries.he[key] ?? key;
}
