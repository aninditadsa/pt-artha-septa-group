import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { businessUnits } from "@/lib/data/units";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteConfig.url, changeFrequency: "monthly", priority: 1 },
    { url: `${siteConfig.url}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/ecosystem`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteConfig.url}/portfolio`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteConfig.url}/news`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${siteConfig.url}/partnership`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/contact`, changeFrequency: "yearly", priority: 0.6 },
  ];

  const unitRoutes: MetadataRoute.Sitemap = businessUnits.map((unit) => ({
    url: `${siteConfig.url}/ecosystem/${unit.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...unitRoutes];
}
