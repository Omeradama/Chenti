/** Locale-resolved content shapes consumed by the React components. */

export type Locale = "he" | "en";

export interface SiteContent {
  brandName: string;
  brandSub: string;
  logoUrl: string | null;
  footerTagline: string;
  hero: {
    eyebrow: string;
    title: string;
    titleEmphasis: string;
    subtitle: string;
    imageUrl: string | null;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  studio: { eyebrow: string; title: string; body: string; imageUrl: string | null };
  chen: { eyebrow: string; title: string; body: string; imageUrl: string | null };
  sections: {
    experience: { eyebrow: string; title: string; lead: string };
    dates: { eyebrow: string; title: string; lead: string };
    gallery: { eyebrow: string; title: string; lead: string };
    testimonials: { eyebrow: string; title: string };
    shop: { eyebrow: string; title: string; lead: string; note: string };
    contact: { eyebrow: string; title: string };
  };
  contact: {
    whatsapp: string;
    phoneDisplay: string;
    email: string;
    address: string;
    hours: string;
    mapEmbedUrl: string;
    instagram: string;
    facebook: string;
  };
}

export interface Workshop {
  icon: string;
  title: string;
  description: string;
}

export interface WorkshopDateItem {
  dateISO: string;
  title: string;
  time: string;
  price: string;
  note: string;
  soldOut: boolean;
}

export interface GalleryItem {
  imageUrl: string;
  alt: string;
  tall: boolean;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  available: boolean;
  isNew: boolean;
  imageUrl: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  location: string;
}

export interface PageData {
  site: SiteContent;
  workshops: Workshop[];
  dates: WorkshopDateItem[];
  gallery: GalleryItem[];
  products: Product[];
  testimonials: Testimonial[];
}
