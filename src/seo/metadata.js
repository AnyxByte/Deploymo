// Builds the per-page SEO metadata (title, description, canonical, social).
// Titles: at most 60 characters. Descriptions: at most 160.
export function pageMetadata({ title, description, path = "/" }) {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path },
    twitter: { title, description },
  };
}
