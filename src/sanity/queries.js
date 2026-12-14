import { groq } from "next-sanity";
import { sanityFetch } from "./client";

const live = `_type == "post" && defined(slug.current) && publishedAt <= now()`;

const card = `
  _id,
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  _updatedAt,
  mainImage,
  "category": category->{ title, "slug": slug.current },
  "characters": length(pt::text(body))
`;

export function getPosts() {
  return sanityFetch(
    groq`*[${live}] | order(publishedAt desc) { ${card} }`,
    {},
    [],
  );
}

export function getLatestPosts(limit = 3) {
  return sanityFetch(
    groq`*[${live}] | order(publishedAt desc) [0...$limit] { ${card} }`,
    { limit },
    [],
  );
}

export function getPostSlugs() {
  return sanityFetch(
    groq`*[${live}] { "slug": slug.current, _updatedAt }`,
    {},
    [],
  );
}

export function getPost(slug) {
  return sanityFetch(
    groq`*[${live} && slug.current == $slug][0] {
      ${card},
      seoTitle,
      body,
      faqs[]{ question, answer },
      "author": author->{ name, role, image, bio }
    }`,
    { slug },
    null,
  );
}

export async function getRelatedPosts(slug, categorySlug, limit = 3) {
  const posts = await sanityFetch(
    groq`*[${live} && slug.current != $slug] | order(publishedAt desc) [0...12] { ${card} }`,
    { slug },
    [],
  );

  return posts
    .sort(
      (a, b) =>
        (b.category?.slug === categorySlug) -
        (a.category?.slug === categorySlug),
    )
    .slice(0, limit);
}
