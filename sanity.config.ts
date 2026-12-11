"use client";

/**
 * Sanity Studio configuration — this is what powers Chen's backoffice
 * at /studio. It is mounted inside the Next.js app (see app/studio).
 */
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./sanity/schemas";
import { deskStructure } from "./sanity/structure";
import { projectId, dataset, apiVersion } from "./sanity/env";

export default defineConfig({
  name: "chenti",
  title: "Chenti Ceramics — ניהול האתר",
  basePath: "/studio",
  projectId,
  dataset,
  plugins: [
    structureTool({ structure: deskStructure }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
  schema: {
    types: schemaTypes,
  },
});
