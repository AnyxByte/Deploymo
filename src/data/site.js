// Single source of truth for Deploymo's name, address and phone (NAP).
// Google matches these against the Google Business Profile and directory
// listings, so they must be IDENTICAL everywhere.
//
// Fields set to null are placeholders: the schema and UI leave them out until
// they are filled in. Never fill them with made-up values.

export const site = {
  name: 'Deploymo',
  legalName: 'Deploymo', // TODO: registered company name, if different
  url: 'https://www.deploymo.com',
  tagline: 'Event Staffing Agency in Mumbai',
  description:
    'Deploymo is an event staffing and promotional manpower agency in Mumbai, Navi Mumbai and Thane. Brand promoters, hostesses, anchors, volunteers, multilingual staff and bouncers. 500 staff in a day, urgent staff in 30 minutes.',
  phone: '+918982652749',
  phoneDisplay: '+91 89826 52749',
  whatsapp: '918982652749',
  email: 'info@deploymo.com',
  foundingYear: null, // TODO: e.g. 2018 (the brief says 8+ years)
  yearsExperience: '8+',

  // TODO: fill in the real office address before launch. Local SEO depends on it.
  address: {
    streetAddress: null, // e.g. 'Office 12, Building, Street'
    addressLocality: 'Mumbai',
    addressRegion: 'Maharashtra',
    postalCode: null, // e.g. '400053'
    addressCountry: 'IN',
  },
  geo: null, // TODO: { latitude: 19.xxxx, longitude: 72.xxxx } from Google Maps
  openingHours: null, // TODO: e.g. ['Mo-Su 08:00-22:00']
  googleMapsUrl: null, // TODO: link to the Google Business Profile

  // TODO: only set once the Google Business Profile has real reviews.
  // AggregateRating schema is only output when both are set.
  rating: null, // e.g. 4.9
  reviewCount: null, // e.g. 120

  social: [
    // TODO: add real profile URLs; they become schema.org sameAs links
    // 'https://www.instagram.com/deploymo',
    // 'https://www.linkedin.com/company/deploymo',
  ],

  areaServed: ['Mumbai', 'Navi Mumbai', 'Thane'],

  stats: {
    perDay: 500,
    urgentMinutes: 30,
    zomato: '270+',
    marathon: '200+',
  },
};

export const telHref = `tel:${site.phone}`;
export const waHref = (text) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
