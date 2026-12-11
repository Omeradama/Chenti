import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "./env";

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  // CDN for fast cached reads in production; bypassed for draft/preview.
  useCdn: true,
});
