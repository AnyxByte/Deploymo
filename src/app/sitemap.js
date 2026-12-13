import { site } from "@/data/site";
import { keywords } from "@/seo/keywords";

// Only list URLs that exist. When you publish a page, add its URL to LIVE so
// it appears in the sitemap. Listing URLs that return 404 wastes crawl budget.
const LIVE = new Set(["/", "/contact", "/about"]);

export default function sitemap() {
  const now = new Date();
  const all = [
    { url: "/", priority: 1.0, changeFrequency: "weekly" },
    { url: "/contact", priority: 0.8, changeFrequency: "yearly" },
    { url: "/about", priority: 0.7, changeFrequency: "yearly" },
    ...keywords.services.map((s) => ({
      url: s.url,
      priority: 0.9,
      changeFrequency: "monthly",
    })),
    ...keywords.locations.map((l) => ({
      url: l.url,
      priority: 0.8,
      changeFrequency: "monthly",
    })),
  ];
  return all
    .filter((p) => LIVE.has(p.url))
    .map((p) => ({
      url: `${site.url}${p.url === "/" ? "" : p.url}`,
      lastModified: now,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    }));
}
