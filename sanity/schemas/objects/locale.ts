import { defineType, defineField } from "sanity";

/**
 * Field-level localization. Each translatable field stores a Hebrew value
 * and (optionally) an English one. Hebrew is the primary language; English
 * can be filled in later from the same backoffice with zero code changes.
 */
const LANGUAGES = [
  { id: "he", title: "עברית" },
  { id: "en", title: "English" },
];

export const localeString = defineType({
  name: "localeString",
  title: "טקסט קצר (דו־לשוני)",
  type: "object",
  fieldsets: [{ name: "translations", title: "תרגומים", options: { collapsible: true } }],
  fields: LANGUAGES.map((lang) =>
    defineField({
      name: lang.id,
      title: lang.title,
      type: "string",
      fieldset: lang.id === "he" ? undefined : "translations",
    })
  ),
});

export const localeText = defineType({
  name: "localeText",
  title: "טקסט (דו־לשוני)",
  type: "object",
  fieldsets: [{ name: "translations", title: "תרגומים", options: { collapsible: true } }],
  fields: LANGUAGES.map((lang) =>
    defineField({
      name: lang.id,
      title: lang.title,
      type: "text",
      rows: 4,
      fieldset: lang.id === "he" ? undefined : "translations",
    })
  ),
});

export const localeBlock = defineType({
  name: "localeBlock",
  title: "תוכן עשיר (דו־לשוני)",
  type: "object",
  fieldsets: [{ name: "translations", title: "תרגומים", options: { collapsible: true } }],
  fields: LANGUAGES.map((lang) =>
    defineField({
      name: lang.id,
      title: lang.title,
      type: "array",
      of: [{ type: "block", styles: [{ title: "רגיל", value: "normal" }], lists: [] }],
      fieldset: lang.id === "he" ? undefined : "translations",
    })
  ),
});
