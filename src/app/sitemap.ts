import type { MetadataRoute } from "next";
import { unstable_rethrow } from "next/navigation";

import { getPublicFilms } from "@/lib/api/films";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://prana-pictures-ui.vercel.app"
).replace(/\/+$/, "");

const staticPages: Array<{
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}> = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/filmography", priority: 0.8, changeFrequency: "weekly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/watch", priority: 0.8, changeFrequency: "weekly" },
  { path: "/legal", priority: 0.8, changeFrequency: "yearly" },
  { path: "/disclaimer", priority: 0.8, changeFrequency: "yearly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = staticPages.map((page) => ({
    url: `${siteUrl}${page.path}`,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  try {
    const films = await getPublicFilms();
    const filmEntries: MetadataRoute.Sitemap = films.map((film) => ({
      url: `${siteUrl}/filmography/${encodeURIComponent(film.slug)}`,
      changeFrequency: "monthly",
      priority: film.isFeatured ? 0.8 : 0.64,
      ...(film.updatedAt ? { lastModified: new Date(film.updatedAt) } : {}),
    }));

    return [...staticEntries, ...filmEntries];
  } catch (error) {
    unstable_rethrow(error);
    console.error("Unable to load films for sitemap:", error);
    return staticEntries;
  }
}
