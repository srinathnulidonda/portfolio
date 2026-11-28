// app/sitemap.ts
import type { MetadataRoute } from "next";
import profile from "@/assets/images/profile.webp";
import { SITE } from "@/data/constant";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE.url}/`,
      lastModified: new Date(SITE.updated),
      changeFrequency: "monthly",
      priority: 1,
      images: [new URL(profile.src, SITE.url).href],
    },
  ];
}