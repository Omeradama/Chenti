import { defineType, defineField } from "sanity";

/**
 * Site-wide settings — a single editable document. Holds the brand,
 * all hero/section copy, and the contact details. This is the heart of
 * the "manage the texts" backoffice.
 */
export const siteSettings = defineType({
  name: "siteSettings",
  title: "הגדרות האתר",
  type: "document",
  groups: [
    { name: "brand", title: "מותג" },
    { name: "hero", title: "כותרת ראשית" },
    { name: "about", title: "אודות" },
    { name: "sections", title: "כותרות מקטעים" },
    { name: "contact", title: "פרטי קשר" },
  ],
  fields: [
    // ---------- brand ----------
    defineField({ name: "brandName", title: "שם המותג", type: "string", group: "brand", initialValue: "Chenti" }),
    defineField({ name: "brandSub", title: "תת־שם (Ceramics)", type: "string", group: "brand", initialValue: "Ceramics" }),
    defineField({ name: "logo", title: "לוגו", type: "image", options: { hotspot: true }, group: "brand" }),
    defineField({ name: "footerTagline", title: "משפט בפוטר", type: "localeString", group: "brand" }),

    // ---------- hero ----------
    defineField({ name: "heroEyebrow", title: "טקסט עליון", type: "localeString", group: "hero" }),
    defineField({ name: "heroTitle", title: "כותרת", type: "localeString", group: "hero" }),
    defineField({ name: "heroTitleEmphasis", title: "כותרת — מילים מודגשות", type: "localeString", group: "hero", description: "החלק שיופיע בצבע" }),
    defineField({ name: "heroSubtitle", title: "תקציר", type: "localeText", group: "hero" }),
    defineField({ name: "heroImage", title: "תמונת רקע", type: "image", options: { hotspot: true }, group: "hero" }),
    defineField({ name: "heroCtaPrimary", title: "כפתור ראשי", type: "localeString", group: "hero" }),
    defineField({ name: "heroCtaSecondary", title: "כפתור משני", type: "localeString", group: "hero" }),

    // ---------- about studio ----------
    defineField({ name: "studioEyebrow", title: "אודות הסטודיו · טקסט עליון", type: "localeString", group: "about" }),
    defineField({ name: "studioTitle", title: "אודות הסטודיו · כותרת", type: "localeString", group: "about" }),
    defineField({ name: "studioBody", title: "אודות הסטודיו · טקסט", type: "localeText", group: "about" }),
    defineField({ name: "studioImage", title: "אודות הסטודיו · תמונה", type: "image", options: { hotspot: true }, group: "about" }),

    // ---------- about chen ----------
    defineField({ name: "chenEyebrow", title: "אודות חן · טקסט עליון", type: "localeString", group: "about" }),
    defineField({ name: "chenTitle", title: "אודות חן · כותרת", type: "localeString", group: "about" }),
    defineField({ name: "chenBody", title: "אודות חן · טקסט", type: "localeText", group: "about" }),
    defineField({ name: "chenImage", title: "אודות חן · תמונה", type: "image", options: { hotspot: true }, group: "about" }),

    // ---------- section intros ----------
    defineField({ name: "experienceEyebrow", title: "סדנאות · טקסט עליון", type: "localeString", group: "sections" }),
    defineField({ name: "experienceTitle", title: "סדנאות · כותרת", type: "localeString", group: "sections" }),
    defineField({ name: "experienceLead", title: "סדנאות · תקציר", type: "localeText", group: "sections" }),
    defineField({ name: "datesEyebrow", title: "מועדים · טקסט עליון", type: "localeString", group: "sections" }),
    defineField({ name: "datesTitle", title: "מועדים · כותרת", type: "localeString", group: "sections" }),
    defineField({ name: "datesLead", title: "מועדים · תקציר", type: "localeText", group: "sections" }),
    defineField({ name: "galleryEyebrow", title: "גלריה · טקסט עליון", type: "localeString", group: "sections" }),
    defineField({ name: "galleryTitle", title: "גלריה · כותרת", type: "localeString", group: "sections" }),
    defineField({ name: "galleryLead", title: "גלריה · תקציר", type: "localeText", group: "sections" }),
    defineField({ name: "testimonialsEyebrow", title: "המלצות · טקסט עליון", type: "localeString", group: "sections" }),
    defineField({ name: "testimonialsTitle", title: "המלצות · כותרת", type: "localeString", group: "sections" }),
    defineField({ name: "shopEyebrow", title: "חנות · טקסט עליון", type: "localeString", group: "sections" }),
    defineField({ name: "shopTitle", title: "חנות · כותרת", type: "localeString", group: "sections" }),
    defineField({ name: "shopLead", title: "חנות · תקציר", type: "localeText", group: "sections" }),
    defineField({ name: "shopNote", title: "חנות · הערה תחתונה", type: "localeText", group: "sections" }),

    // ---------- contact ----------
    defineField({ name: "contactEyebrow", title: "צרו קשר · טקסט עליון", type: "localeString", group: "contact" }),
    defineField({ name: "contactTitle", title: "צרו קשר · כותרת", type: "localeString", group: "contact" }),
    defineField({
      name: "whatsapp",
      title: "מספר וואטסאפ",
      type: "string",
      group: "contact",
      description: "בפורמט בינלאומי ללא + או רווחים, לדוגמה 972501234567",
      validation: (Rule) => Rule.regex(/^\d{8,15}$/, { name: "phone" }).warning("מספר בפורמט בינלאומי, ספרות בלבד"),
    }),
    defineField({ name: "phoneDisplay", title: "טלפון (לתצוגה)", type: "string", group: "contact", description: "לדוגמה 050-1234567" }),
    defineField({ name: "email", title: "אימייל", type: "string", group: "contact" }),
    defineField({ name: "address", title: "כתובת", type: "localeString", group: "contact" }),
    defineField({ name: "hours", title: "שעות פעילות", type: "localeString", group: "contact" }),
    defineField({ name: "mapEmbedUrl", title: "קישור הטמעה — Google Maps", type: "url", group: "contact", description: "מתוך Google Maps → שיתוף → הטמעת מפה → קישור src" }),
    defineField({ name: "instagram", title: "אינסטגרם", type: "url", group: "contact" }),
    defineField({ name: "facebook", title: "פייסבוק", type: "url", group: "contact" }),
  ],
  preview: { prepare: () => ({ title: "הגדרות האתר" }) },
});
