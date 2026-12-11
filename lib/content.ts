import { sanityClient } from "@/sanity/client";
import { isSanityConfigured } from "@/sanity/env";
import { urlForImage } from "@/sanity/image";
import { getDefaultContent } from "./defaultContent";
import type {
  Locale,
  PageData,
  SiteContent,
  Workshop,
  WorkshopDateItem,
  GalleryItem,
  Product,
  Testimonial,
} from "./types";

type LocaleField = { he?: string; en?: string } | undefined;
const loc = (f: LocaleField, l: Locale): string => (f ? (l === "en" ? f.en || f.he || "" : f.he || "") : "");
const img = (image: unknown, width = 1600): string | null => {
  // Skip images whose upload never finished in the Studio (no asset yet):
  // they would otherwise render as a blank frame.
  const ref = (image as { asset?: { _ref?: string } } | null)?.asset?._ref;
  if (!image || !ref) return null;
  try {
    return urlForImage(image as never).width(width).auto("format").url();
  } catch {
    return null;
  }
};

const QUERY = `{
  "settings": *[_type == "siteSettings"][0],
  "workshops": *[_type == "workshop"] | order(order asc),
  "dates": *[_type == "workshopDate"] | order(date asc),
  "gallery": *[_type == "galleryImage"] | order(order asc),
  "products": *[_type == "product"] | order(order asc),
  "testimonials": *[_type == "testimonial"] | order(order asc)
}`;

/**
 * The single content entry point used by the page. Uses live Sanity content
 * when the project is configured; otherwise (and on any error, or for any
 * empty collection) falls back to the bundled default content so the site
 * always renders.
 */
export async function getPageData(locale: Locale): Promise<PageData> {
  const defaults = getDefaultContent(locale);
  if (!isSanityConfigured) return defaults;

  let raw: Record<string, unknown>;
  try {
    raw = await sanityClient.fetch(QUERY, {}, { next: { revalidate: 60 } });
  } catch {
    return defaults;
  }

  const s = raw.settings as Record<string, unknown> | null;
  const site: SiteContent = s
    ? {
        brandName: (s.brandName as string) || defaults.site.brandName,
        brandSub: (s.brandSub as string) || defaults.site.brandSub,
        logoUrl: img(s.logo, 200) || defaults.site.logoUrl,
        footerTagline: loc(s.footerTagline as LocaleField, locale) || defaults.site.footerTagline,
        hero: {
          eyebrow: loc(s.heroEyebrow as LocaleField, locale) || defaults.site.hero.eyebrow,
          title: loc(s.heroTitle as LocaleField, locale) || defaults.site.hero.title,
          titleEmphasis: loc(s.heroTitleEmphasis as LocaleField, locale) || defaults.site.hero.titleEmphasis,
          subtitle: loc(s.heroSubtitle as LocaleField, locale) || defaults.site.hero.subtitle,
          imageUrl: img(s.heroImage) || defaults.site.hero.imageUrl,
          ctaPrimary: loc(s.heroCtaPrimary as LocaleField, locale) || defaults.site.hero.ctaPrimary,
          ctaSecondary: loc(s.heroCtaSecondary as LocaleField, locale) || defaults.site.hero.ctaSecondary,
        },
        studio: {
          eyebrow: loc(s.studioEyebrow as LocaleField, locale) || defaults.site.studio.eyebrow,
          title: loc(s.studioTitle as LocaleField, locale) || defaults.site.studio.title,
          body: loc(s.studioBody as LocaleField, locale) || defaults.site.studio.body,
          imageUrl: img(s.studioImage) || defaults.site.studio.imageUrl,
        },
        chen: {
          eyebrow: loc(s.chenEyebrow as LocaleField, locale) || defaults.site.chen.eyebrow,
          title: loc(s.chenTitle as LocaleField, locale) || defaults.site.chen.title,
          body: loc(s.chenBody as LocaleField, locale) || defaults.site.chen.body,
          imageUrl: img(s.chenImage) || defaults.site.chen.imageUrl,
        },
        sections: {
          experience: intro(s, "experience", locale, defaults),
          dates: intro(s, "dates", locale, defaults),
          gallery: intro(s, "gallery", locale, defaults),
          testimonials: {
            eyebrow: loc(s.testimonialsEyebrow as LocaleField, locale) || defaults.site.sections.testimonials.eyebrow,
            title: loc(s.testimonialsTitle as LocaleField, locale) || defaults.site.sections.testimonials.title,
          },
          shop: {
            eyebrow: loc(s.shopEyebrow as LocaleField, locale) || defaults.site.sections.shop.eyebrow,
            title: loc(s.shopTitle as LocaleField, locale) || defaults.site.sections.shop.title,
            lead: loc(s.shopLead as LocaleField, locale) || defaults.site.sections.shop.lead,
            note: loc(s.shopNote as LocaleField, locale) || defaults.site.sections.shop.note,
          },
          contact: {
            eyebrow: loc(s.contactEyebrow as LocaleField, locale) || defaults.site.sections.contact.eyebrow,
            title: loc(s.contactTitle as LocaleField, locale) || defaults.site.sections.contact.title,
          },
        },
        contact: {
          whatsapp: toWhatsApp((s.whatsapp as string) || defaults.site.contact.whatsapp),
          phoneDisplay: (s.phoneDisplay as string) || defaults.site.contact.phoneDisplay,
          email: (s.email as string) || defaults.site.contact.email,
          address: loc(s.address as LocaleField, locale) || defaults.site.contact.address,
          hours: loc(s.hours as LocaleField, locale) || defaults.site.contact.hours,
          mapEmbedUrl: (s.mapEmbedUrl as string) || defaults.site.contact.mapEmbedUrl,
          instagram: (s.instagram as string) || defaults.site.contact.instagram,
          facebook: (s.facebook as string) || defaults.site.contact.facebook,
        },
      }
    : defaults.site;

  const workshops = arr(raw.workshops).map<Workshop>((w) => ({
    icon: (w.icon as string) || "wheel",
    title: loc(w.title as LocaleField, locale),
    description: loc(w.description as LocaleField, locale),
  }));

  const dates = arr(raw.dates).map<WorkshopDateItem>((d) => ({
    dateISO: (d.date as string) || "",
    title: loc(d.title as LocaleField, locale),
    time: (d.time as string) || "",
    price: (d.price as string) || "",
    note: loc(d.note as LocaleField, locale),
    soldOut: !!d.soldOut,
  }));

  const gallery = arr(raw.gallery)
    .map<GalleryItem | null>((g) => {
      const url = img(g.image, 1200);
      return url ? { imageUrl: url, alt: loc(g.alt as LocaleField, locale), tall: !!g.tall } : null;
    })
    .filter((x): x is GalleryItem => x !== null);

  const products = arr(raw.products)
    .map<Product | null>((p) => {
      const url = img(p.image, 1000);
      return url
        ? {
            id: (p._id as string) || Math.random().toString(36).slice(2),
            name: loc(p.name as LocaleField, locale),
            description: loc(p.description as LocaleField, locale),
            price: (p.price as number) ?? 0,
            available: p.available !== false,
            isNew: p.isNew === true,
            imageUrl: url,
          }
        : null;
    })
    .filter((x): x is Product => x !== null);

  const testimonials = arr(raw.testimonials).map<Testimonial>((t) => ({
    quote: loc(t.quote as LocaleField, locale),
    author: (t.author as string) || "",
    location: loc(t.location as LocaleField, locale),
  }));

  return {
    site,
    workshops: workshops.length ? workshops : defaults.workshops,
    // Real dates only: never fall back to the sample dates, and hide past ones.
    dates: upcoming(dates),
    gallery: gallery.length ? gallery : defaults.gallery,
    products: products.length ? products : defaults.products,
    testimonials: testimonials.length ? testimonials : defaults.testimonials,
  };
}

/**
 * wa.me needs the full international number, digits only ("972543100642").
 * The Studio field is often filled in local form ("054-3100642").
 */
export function toWhatsApp(raw: string): string {
  let d = (raw || "").replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.startsWith("0")) d = "972" + d.slice(1);
  return d;
}

/** Keep dates from today onwards (dates without a day are kept). */
function upcoming(list: WorkshopDateItem[]): WorkshopDateItem[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return list.filter((d) => !d.dateISO || new Date(d.dateISO) >= today);
}

function arr(v: unknown): Record<string, unknown>[] {
  return Array.isArray(v) ? (v as Record<string, unknown>[]) : [];
}

function intro(
  s: Record<string, unknown>,
  key: "experience" | "dates" | "gallery",
  locale: Locale,
  defaults: PageData
): { eyebrow: string; title: string; lead: string } {
  return {
    eyebrow: loc(s[`${key}Eyebrow`] as LocaleField, locale) || defaults.site.sections[key].eyebrow,
    title: loc(s[`${key}Title`] as LocaleField, locale) || defaults.site.sections[key].title,
    lead: loc(s[`${key}Lead`] as LocaleField, locale) || defaults.site.sections[key].lead,
  };
}
