import { defineType, defineField } from "sanity";

/** Upcoming workshop dates. Registration happens via WhatsApp. */
export const workshopDate = defineType({
  name: "workshopDate",
  title: "מועד סדנה",
  type: "document",
  fields: [
    defineField({ name: "date", title: "תאריך", type: "date", options: { dateFormat: "DD/MM/YYYY" }, validation: (R) => R.required() }),
    defineField({ name: "title", title: "שם הסדנה", type: "localeString", validation: (R) => R.required() }),
    defineField({ name: "time", title: "שעות", type: "string", description: "לדוגמה 18:00–20:30" }),
    defineField({ name: "price", title: "מחיר", type: "string", description: "לדוגמה ₪180" }),
    defineField({ name: "note", title: "הערה", type: "localeString", description: "לדוגמה: יום שלישי / 6 מפגשים" }),
    defineField({ name: "soldOut", title: "אזל", type: "boolean", initialValue: false }),
  ],
  orderings: [{ name: "byDate", title: "לפי תאריך", by: [{ field: "date", direction: "asc" }] }],
  preview: {
    select: { title: "title.he", date: "date" },
    prepare: ({ title, date }) => ({ title, subtitle: date }),
  },
});
