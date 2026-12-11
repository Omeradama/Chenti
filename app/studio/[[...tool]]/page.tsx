/**
 * Chen's backoffice — the Sanity Studio, mounted at /studio.
 * Everything on the site (texts, images, gallery, products, prices, dates)
 * is edited from here.
 */
import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";

export const dynamic = "force-static";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
