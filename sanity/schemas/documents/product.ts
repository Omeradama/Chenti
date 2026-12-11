import { defineType, defineField } from "sanity";

/** Store products. Price + availability are managed here. */
export const product = defineType({
  name: "product",
  title: "מוצר בחנות",
  type: "document",
  fields: [
    defineField({ name: "name", title: "שם המוצר", type: "localeString", validation: (R) => R.required() }),
    defineField({ name: "image", title: "תמונה", type: "image", options: { hotspot: true }, validation: (R) => R.required() }),
    defineField({ name: "description", title: "תיאור", type: "localeText" }),
    defineField({ name: "price", title: "מחיר (₪)", type: "number", validation: (R) => R.required().min(0) }),
    defineField({ name: "available", title: "במלאי", type: "boolean", initialValue: true }),
    defineField({ name: "isNew", title: "מוצר חדש (תווית 'חדש')", type: "boolean", initialValue: false }),
    defineField({
      name: "slug",
      title: "מזהה (לכתובת)",
      type: "slug",
      options: { source: "name.he", maxLength: 60 },
    }),
    defineField({ name: "order", title: "סדר", type: "number", initialValue: 0 }),
  ],
  orderings: [{ name: "manual", title: "לפי סדר", by: [{ field: "order", direction: "asc" }] }],
  preview: {
    select: { title: "name.he", price: "price", media: "image" },
    prepare: ({ title, price, media }) => ({ title, subtitle: price ? `₪${price}` : "", media }),
  },
});
