// Single source of truth for Deploymo's name, address and phone (NAP).
// Google matches these against the Google Business Profile and directory
// listings, so they must be IDENTICAL everywhere.
//
// Fields set to null are placeholders: the schema and UI leave them out until
// they are filled in. Never fill them with made-up values.

export const site = {
  name: "Deploymo",
  legalName: "Deploymo", // TODO: registered company name, if different
  url: "https://www.deploymo.com",
  tagline: "Event Staffing Agency in Mumbai",
  description:
    "Deploymo is an event staffing and promotional manpower agency in Mumbai, Navi Mumbai and Thane. Brand promoters, hostesses, anchors, volunteers, multilingual staff and bouncers. 500 staff in a day, urgent staff ready in 30 minutes.",
  phone: "+918982652749",
  phoneDisplay: "+91 89826 52749",
  whatsapp: "918982652749",
  email: "info@deploymo.com",
  foundingYear: null, // TODO: e.g. 2018 (the brief says 8+ years)
  yearsExperience: "8+",

  address: {
    streetAddress:
      "Rustomjee Elements, near ESIC Nagar, New D. N. Nagar, D.N.Nagar, Andheri West",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    postalCode: "400053",
    addressCountry: "IN",
  },
  geo: { latitude: 19.120317, longitude: 72.829515 },
  openingHours: ["Mo-Sa 09:00-20:00"],
  googleMapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=19.120317,72.829515",

  rating: 4.7, // e.g. 4.9
  reviewCount: 7, // e.g. 120

  social: [
    // TODO: add real profile URLs; they become schema.org sameAs links
    // 'https://www.instagram.com/deploymo',
    // 'https://www.linkedin.com/company/deploymo',
  ],

  areaServed: ["Mumbai", "Navi Mumbai", "Thane"],

  stats: {
    perDay: 500,
    urgentMinutes: 30,
    zomato: "270+",
    marathon: "200+",
  },
};

export const telHref = `tel:${site.phone}`;
export const waHref = (text) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
