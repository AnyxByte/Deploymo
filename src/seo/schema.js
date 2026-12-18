import { site } from "@/data/site";
import { serviceCategories } from "@/data/serviceCategories";
import { homeFaqs as faqs } from "@/data/faqs";

const clean = (obj) =>
  Object.fromEntries(
    Object.entries(obj).filter(
      ([, v]) =>
        v !== null && v !== undefined && !(Array.isArray(v) && v.length === 0),
    ),
  );

const hasPlaceholder = (s) => /\[[^\]]*\]/.test(s);

export function organizationSchema() {
  return clean({
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: `${site.url}/logo.png`,
    email: site.email,
    telephone: site.phone,
    foundingDate: site.foundingYear ? String(site.foundingYear) : null,
    sameAs: site.social,
  });
}

export function localBusinessSchema() {
  const address = site.address.streetAddress
    ? clean({ "@type": "PostalAddress", ...site.address })
    : null;

  return clean({
    "@type": ["EmploymentAgency", "LocalBusiness"],
    "@id": `${site.url}/#business`,
    name: site.name,
    description: site.description,
    url: site.url,
    image: `${site.url}/opengraph-image`,
    telephone: site.phone,
    email: site.email,
    priceRange: "₹₹",
    address,
    geo: site.geo ? { "@type": "GeoCoordinates", ...site.geo } : null,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "20:00",
      },
    ],
    hasMap: site.googleMapsUrl,
    areaServed: site.areaServed.map((name) => ({ "@type": "City", name })),
    parentOrganization: { "@id": `${site.url}/#organization` },
    // Categories only: each category page carries its own detailed Service data
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Event staffing services in Mumbai",
      itemListElement: serviceCategories.map((c) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: c.title,
          url: `${site.url}${c.href}`,
        },
      })),
    },
  });
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    inLanguage: "en-IN",
    publisher: { "@id": `${site.url}/#organization` },
  };
}

export function webPageSchema({ path = "/", name, description }) {
  return {
    "@type": "WebPage",
    "@id": `${site.url}${path}#webpage`,
    url: `${site.url}${path}`,
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#business` },
  };
}

export function faqSchema(items = faqs) {
  // FAQs whose answers still hold [placeholders] are left out of the schema
  // until the client confirms them.
  const ready = items.filter((f) => !hasPlaceholder(f.a));
  return {
    "@type": "FAQPage",
    mainEntity: ready.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

// Every page gets the Organization and LocalBusiness nodes once, so @id
// references like provider: { "@id": ".../#business" } always resolve.
export function graph(...nodes) {
  const all = nodes.filter(Boolean);
  const ids = new Set(all.map((n) => n["@id"]));
  if (!ids.has(`${site.url}/#organization`)) all.unshift(organizationSchema());
  if (!ids.has(`${site.url}/#business`))
    all.splice(1, 0, localBusinessSchema());
  return { "@context": "https://schema.org", "@graph": all };
}

export function breadcrumbSchema(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${site.url}${path === "/" ? "" : path}`,
    })),
  };
}

export function contactPageSchema({ path = "/contact", name, description }) {
  return {
    "@type": "ContactPage",
    "@id": `${site.url}${path}#webpage`,
    url: `${site.url}${path}`,
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#business` },
    mainEntity: {
      "@id": `${site.url}/#business`,
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: site.phone,
          email: site.email,
          areaServed: "IN",
          availableLanguage: ["English", "Hindi", "Marathi"],
        },
      ],
    },
  };
}

export function aboutPageSchema({ path = "/about", name, description }) {
  return {
    "@type": "AboutPage",
    "@id": `${site.url}${path}#webpage`,
    url: `${site.url}${path}`,
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#organization` },
    mainEntity: { "@id": `${site.url}/#business` },
  };
}

// A listing page (e.g. Our Work) with its items as an ItemList.
export function collectionPageSchema({ path, name, description, items = [] }) {
  return {
    "@type": "CollectionPage",
    "@id": `${site.url}${path}#webpage`,
    url: `${site.url}${path}`,
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#business` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: item.name,
          description: item.description,
          ...(item.image ? { image: `${site.url}${item.image}` } : {}),
          creator: { "@id": `${site.url}/#business` },
        },
      })),
    },
  };
}
