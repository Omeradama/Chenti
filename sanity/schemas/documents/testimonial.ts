import { defineType, defineField } from "sanity";

/** Customer recommendations. */
export const testimonial = defineType({
  name: "testimonial",
  title: "המלצה",
  type: "document",
  fields: [
    defineField({ name: "quote", title: "ההמלצה", type: "localeText", validation: (R) => R.required() }),
    defineField({ name: "author", title: "שם", type: "string" }),
    defineField({ name: "location", title: "מיקום / תיאור", type: "localeString" }),
    defineField({ name: "order", title: "סדר", type: "number", initialValue: 0 }),
  ],
  orderings: [{ name: "manual", title: "לפי סדר", by: [{ field: "order", direction: "asc" }] }],
  preview: {
    select: { title: "author", subtitle: "quote.he" },
  },
});
