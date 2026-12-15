import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, changeFrequency: "monthly", priority: 1 },
    { url: `${siteConfig.url}${siteConfig.demos.ai}`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteConfig.url}${siteConfig.demos.flow}`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteConfig.url}/privacidade`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
