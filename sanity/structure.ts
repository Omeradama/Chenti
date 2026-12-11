import type { StructureResolver } from "sanity/structure";

export const deskStructure: StructureResolver = (S) =>
  S.list()
    .id("root")
    .title("ניהול האתר")
    .items([
      S.listItem()
        .id("siteSettings")
        .title("הגדרות האתר")
        .child(
          S.document()
            .id("siteSettings-editor")
            .schemaType("siteSettings")
            .documentId("siteSettings")
        ),
      S.documentTypeListItem("workshop").title("סוגי סדנאות"),
      S.documentTypeListItem("workshopDate").title("מועדים"),
      S.documentTypeListItem("galleryImage").title("גלריה"),
      S.documentTypeListItem("product").title("חנות — מוצרים"),
      S.documentTypeListItem("testimonial").title("המלצות"),
    ]);
