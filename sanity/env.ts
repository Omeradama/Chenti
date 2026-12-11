/**
 * Sanity environment config.
 *
 * Until Chen's Sanity project is provisioned, the site runs entirely on
 * bundled default content (see lib/defaultContent.ts). Once you create a
 * Sanity project and set these env vars, the site + /studio go live on the CMS.
 */
export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-10-01";

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

// "placeholder" is a valid-format stand-in so the app never crashes before
// the real project is created. isSanityConfigured guards all live data calls.
export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "placeholder";

export const isSanityConfigured = projectId !== "placeholder" && !!projectId;

// Optional write token used only by the seed script (never shipped to client).
export const token = process.env.SANITY_API_WRITE_TOKEN || "";
