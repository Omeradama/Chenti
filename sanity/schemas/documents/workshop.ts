import { defineType, defineField } from "sanity";

/** The "what happens in the workshop" cards. */
export const workshop = defineType({
  name: "workshop",
  title: "סוג סדנה",
  type: "document",
  fields: [
    defineField({
      name: "icon",
      title: "אייקון",
      type: "string",
      options: {
        list: [
          { title: "אובניים", value: "wheel" },
          { title: "לוח שנה / קורס", value: "calendar" },
          { title: "קבוצה / אירוע", value: "group" },
          { title: "מתנה", value: "gift" },
          { title: "עלה", value: "leaf" },
          { title: "ידיים", value: "hands" },
        ],
        layout: "dropdown",
      },
      initialValue: "wheel",
    }),
    defineField({ name: "title", title: "כותרת", type: "localeString", validation: (R) => R.required() }),
    defineField({ name: "description", title: "תיאור", type: "localeText" }),
    defineField({ name: "order", title: "סדר", type: "number", initialValue: 0 }),
  ],
  orderings: [{ name: "manual", title: "לפי סדר", by: [{ field: "order", direction: "asc" }] }],
  preview: {
    select: { title: "title.he", subtitle: "icon" },
  },
});
