import type { MetadataRoute } from "next";

import { comparisons } from "@/compare";
import { useCaseGuides } from "@/use-case-guides";
import { CONTENT_UPDATED, PAGE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${PAGE_URL}/`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...["cloud/", "product/", "developers/"].map((path) => ({
      url: `${PAGE_URL}/${path}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: "monthly" as const,
      priority: path === "developers/" ? 0.7 : 0.9,
    })),
    { url: `${PAGE_URL}/privacy/` },
    { url: `${PAGE_URL}/privacy/ios/` },
    {
      url: `${PAGE_URL}/compare/`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...useCaseGuides.map((item) => ({
      url: `${PAGE_URL}/use-cases/${item.slug}/`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...comparisons.map((item) => ({
      url: `${PAGE_URL}/compare/${item.slug}/`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
