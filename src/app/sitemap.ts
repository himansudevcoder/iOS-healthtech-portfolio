import type { MetadataRoute } from "next";
import { apps } from "@/data/apps";
import { articles } from "@/data/articles";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/apps", "/articles", "/contact", "/privacy", "/terms"].map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.7,
  }));
  const posts = articles
    .filter((a) => a.blocks?.length)
    .map((a) => ({ url: `${site.url}/articles/${a.slug}`, lastModified: new Date(a.date), changeFrequency: "yearly" as const, priority: 0.6 }));
  const appPages = apps.map((a) => ({ url: `${site.url}/apps/${a.slug}`, changeFrequency: "monthly" as const, priority: 0.8 }));
  return [...pages, ...appPages, ...posts];
}
