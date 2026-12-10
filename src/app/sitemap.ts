import type { MetadataRoute } from "next";
import { getCatalog } from "@/lib/catalog";
import { categories } from "@/lib/products";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

/** Every page worth indexing: the shop, each category, and each product that can really be bought. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [gb, us] = await Promise.all([getCatalog("GB"), getCatalog("US")]);
  const seen = new Set<string>();
  const products = [...gb, ...us].filter((p) => !p.comingSoon && !seen.has(p.slug) && seen.add(p.slug));
  const now = new Date();
  return [
    { url: siteUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/shop`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    ...["returns", "privacy", "terms"].map((p) => ({ url: `${siteUrl}/${p}`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.3 })),
    { url: `${siteUrl}/site-map`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.3 },
    ...categories.filter((c) => products.some((p) => p.category === c.id)).map((c) => ({ url: `${siteUrl}/shop?category=${c.id}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 })),
    ...products.map((p) => ({ url: `${siteUrl}/product/${p.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 })),
  ];
}
