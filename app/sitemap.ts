import type { MetadataRoute } from "next";

import { siteConfig } from "@/content/site-content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.siteUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.siteUrl}/intro`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];
}
