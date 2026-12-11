import type { SchemaTypeDefinition } from "sanity";

import { localeString, localeText, localeBlock } from "./objects/locale";
import { siteSettings } from "./documents/siteSettings";
import { workshop } from "./documents/workshop";
import { workshopDate } from "./documents/workshopDate";
import { galleryImage } from "./documents/galleryImage";
import { product } from "./documents/product";
import { testimonial } from "./documents/testimonial";

export const schemaTypes: SchemaTypeDefinition[] = [
  // objects
  localeString,
  localeText,
  localeBlock,
  // documents
  siteSettings,
  workshop,
  workshopDate,
  galleryImage,
  product,
  testimonial,
];
