/**
 * Seeds a fresh Sanity dataset with the bundled starter content + the real
 * studio photos, so Chen's backoffice opens already populated (and ready to
 * edit) instead of empty.
 *
 * Usage:
 *   1. Create a Sanity project (see README) and set in .env.local:
 *        NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET,
 *        SANITY_API_WRITE_TOKEN (an "Editor" token)
 *   2. npm run seed
 */
import { config } from "dotenv";
config({ path: ".env.local" });
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@sanity/client";
import { rawContent } from "../lib/defaultContent";

type Bi = { he: string; en?: string };
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || projectId === "placeholder" || !token) {
  console.error(
    "\n✖ Missing config. Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN in .env.local first.\n"
  );
  process.exit(1);
}

const client = createClient({ projectId, dataset, apiVersion: "2024-10-01", token, useCdn: false });
const SEED_DIR = join(process.cwd(), "seed-images");

const lstr = (b: Bi) => ({ _type: "localeString", he: b.he, en: b.en || "" });
const ltext = (b: Bi) => ({ _type: "localeText", he: b.he, en: b.en || "" });

async function uploadImage(file: string) {
  const path = join(SEED_DIR, file);
  const buffer = readFileSync(path);
  const asset = await client.assets.upload("image", buffer, { filename: file });
  return { _type: "image", asset: { _type: "reference", _ref: asset._id } };
}

function fileFromPath(p: string) {
  return p.replace("/images/", "");
}

async function run() {
  console.log(`Seeding project ${projectId} / ${dataset} …`);
  const c = rawContent;

  // Upload the shared images once.
  console.log("Uploading images…");
  const logo = await uploadImage("logo.png");
  const heroImg = await uploadImage(fileFromPath(c.site.hero.image));
  const studioImg = await uploadImage(fileFromPath(c.site.studio.image));
  const chenImg = await uploadImage(fileFromPath(c.site.chen.image));

  const tx = client.transaction();

  // siteSettings (singleton)
  tx.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    brandName: c.site.brandName,
    brandSub: c.site.brandSub,
    logo,
    footerTagline: lstr(c.site.footerTagline),
    heroEyebrow: lstr(c.site.hero.eyebrow),
    heroTitle: lstr(c.site.hero.title),
    heroTitleEmphasis: lstr(c.site.hero.titleEmphasis),
    heroSubtitle: ltext(c.site.hero.subtitle),
    heroImage: heroImg,
    heroCtaPrimary: lstr(c.site.hero.ctaPrimary),
    heroCtaSecondary: lstr(c.site.hero.ctaSecondary),
    studioEyebrow: lstr(c.site.studio.eyebrow),
    studioTitle: lstr(c.site.studio.title),
    studioBody: ltext(c.site.studio.body),
    studioImage: studioImg,
    chenEyebrow: lstr(c.site.chen.eyebrow),
    chenTitle: lstr(c.site.chen.title),
    chenBody: ltext(c.site.chen.body),
    chenImage: chenImg,
    experienceEyebrow: lstr(c.site.sections.experience.eyebrow),
    experienceTitle: lstr(c.site.sections.experience.title),
    experienceLead: ltext(c.site.sections.experience.lead),
    datesEyebrow: lstr(c.site.sections.dates.eyebrow),
    datesTitle: lstr(c.site.sections.dates.title),
    datesLead: ltext(c.site.sections.dates.lead),
    galleryEyebrow: lstr(c.site.sections.gallery.eyebrow),
    galleryTitle: lstr(c.site.sections.gallery.title),
    galleryLead: ltext(c.site.sections.gallery.lead),
    testimonialsEyebrow: lstr(c.site.sections.testimonials.eyebrow),
    testimonialsTitle: lstr(c.site.sections.testimonials.title),
    shopEyebrow: lstr(c.site.sections.shop.eyebrow),
    shopTitle: lstr(c.site.sections.shop.title),
    shopLead: ltext(c.site.sections.shop.lead),
    shopNote: ltext(c.site.sections.shop.note),
    contactEyebrow: lstr(c.site.sections.contact.eyebrow),
    contactTitle: lstr(c.site.sections.contact.title),
    whatsapp: c.site.contact.whatsapp,
    phoneDisplay: c.site.contact.phoneDisplay,
    address: lstr(c.site.contact.address),
    hours: lstr(c.site.contact.hours),
  });

  // workshops
  c.workshops.forEach((w, i) =>
    tx.create({ _type: "workshop", icon: w.icon, title: lstr(w.title), description: ltext(w.description), order: i })
  );
  // dates
  c.dates.forEach((d, i) =>
    tx.create({ _type: "workshopDate", date: d.dateISO, title: lstr(d.title), time: d.time, price: d.price, note: lstr(d.note), soldOut: d.soldOut, order: i })
  );
  // testimonials
  c.testimonials.forEach((t, i) =>
    tx.create({ _type: "testimonial", quote: ltext(t.quote), author: t.author.he, location: lstr(t.location), order: i })
  );

  await tx.commit();
  console.log("Core content committed. Uploading gallery + product images…");

  // Gallery (each needs its own uploaded image)
  for (let i = 0; i < c.gallery.length; i++) {
    const g = c.gallery[i];
    const image = await uploadImage(fileFromPath(g.image));
    await client.create({ _type: "galleryImage", image, alt: lstr(g.alt), tall: g.tall, order: i });
  }
  // Products
  for (let i = 0; i < c.products.length; i++) {
    const p = c.products[i];
    const image = await uploadImage(fileFromPath(p.image));
    await client.create({
      _type: "product",
      name: lstr(p.name),
      image,
      description: ltext(p.description),
      price: p.price,
      available: p.available,
      slug: { _type: "slug", current: `product-${i + 1}` },
      order: i,
    });
  }

  console.log("\n✓ Done! Open /studio to manage everything.\n");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
