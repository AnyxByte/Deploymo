const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Deploymo - event staffing agency in Mumbai",
};

export function pageMetadata({ title, description, path = "/" }) {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images: [ogImage] },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}
