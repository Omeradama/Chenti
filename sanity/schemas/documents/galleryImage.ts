import { defineType, defineField } from "sanity";

/** Gallery images — Chen can add/remove/reorder freely from the backoffice. */
export const galleryImage = defineType({
  name: "galleryImage",
  title: "תמונת גלריה",
  type: "document",
  fields: [
    defineField({ name: "image", title: "תמונה", type: "image", options: { hotspot: true }, validation: (R) => R.required() }),
    defineField({ name: "alt", title: "תיאור התמונה (נגישות)", type: "localeString" }),
    defineField({ name: "tall", title: "תמונה גבוהה (תופסת 2 שורות)", type: "boolean", initialValue: false }),
    defineField({ name: "order", title: "סדר", type: "number", initialValue: 0 }),
  ],
  orderings: [{ name: "manual", title: "לפי סדר", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "alt.he", media: "image" }, prepare: ({ title, media }) => ({ title: title || "תמונה", media }) },
});
