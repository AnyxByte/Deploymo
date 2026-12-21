import { site } from "@/data/site";
import { keywords } from "@/seo/keywords";
import { getPostSlugs } from "@/sanity/queries";
import { serviceCategories } from "@/data/serviceCategories";
import { categoryPages } from "@/data/categoryPages";

const LIVE = new Set([
  "/",
  "/contact",
  "/about",
  "/our-work",
  "/privacy",
  "/terms",
  "/services",
  "/faq",
  "/careers",
  "/locations",
  ...Object.keys(categoryPages).map((slug) => `/services/${slug}`),
]);

export const revalidate = 3600;

export default async function sitemap() {
  const now = new Date();
  const all = [
    { url: "/", priority: 1.0, changeFrequency: "weekly" },
    { url: "/contact", priority: 0.8, changeFrequency: "yearly" },
    { url: "/about", priority: 0.7, changeFrequency: "yearly" },
    { url: "/our-work", priority: 0.8, changeFrequency: "monthly" },
    { url: "/privacy", priority: 0.3, changeFrequency: "yearly" },
    { url: "/terms", priority: 0.3, changeFrequency: "yearly" },
    { url: "/services", priority: 0.9, changeFrequency: "monthly" },
    { url: "/faq", priority: 0.6, changeFrequency: "monthly" },
    { url: "/careers", priority: 0.5, changeFrequency: "monthly" },
    { url: "/locations", priority: 0.8, changeFrequency: "monthly" },
    ...serviceCategories.map((c) => ({
      url: c.href,
      priority: 0.9,
      changeFrequency: "monthly",
    })),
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

  const posts = await getPostSlugs();
  const blog = posts.length
    ? [
        {
          url: `${site.url}/blog`,
          lastModified: now,
          changeFrequency: "weekly",
          priority: 0.7,
        },
        ...posts.map((p) => ({
          url: `${site.url}/blog/${p.slug}`,
          lastModified: new Date(p._updatedAt),
          changeFrequency: "monthly",
          priority: 0.6,
        })),
      ]
    : [];

  const pages = all
    .filter((p) => LIVE.has(p.url))
    .map((p) => ({
      url: `${site.url}${p.url === "/" ? "" : p.url}`,
      lastModified: now,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    }));

  return [...pages, ...blog];
}
