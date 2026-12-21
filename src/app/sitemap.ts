import type { MetadataRoute } from "next";

import { SITE_URL } from "@/data/site";

// Rendered once at build time — required by the static export.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
