import { site } from "@/data/site";
import { keywords } from "@/seo/keywords";

const LIVE = new Set([
  "/",
  "/contact",
  "/about",
  "/our-work",
  "/privacy",
  "/terms",
]);

export default function sitemap() {
  const now = new Date();
  const all = [
    { url: "/", priority: 1.0, changeFrequency: "weekly" },
    { url: "/contact", priority: 0.8, changeFrequency: "yearly" },
    { url: "/about", priority: 0.7, changeFrequency: "yearly" },
    { url: "/our-work", priority: 0.8, changeFrequency: "monthly" },
    { url: "/privacy", priority: 0.3, changeFrequency: "yearly" },
    { url: "/terms", priority: 0.3, changeFrequency: "yearly" },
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
