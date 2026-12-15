// The 7 service categories. Each one gets its own page at /services/<slug>,
// and every service inside it gets a section on that page at #<id>.
//
// To change the names or add a service, edit this file only: the Services
// page, the menu dropdown, the homepage and the footer all read from here.
//
// image: optional photo for the card, e.g. "/images/services/promotional-staff.jpg"
// (landscape, 1200px wide, ~150 KB). Leave it null to show the icon instead.

export const serviceCategories = [
  {
    slug: "event-hospitality-staff",
    title: "Event Hospitality Staff",
    text: "Hostesses, anchors and guest coordinators who welcome and look after your guests.",
    icon: "hospitality",
    image: null,
    services: [
      { id: "event-hostesses", name: "Event Hostesses" },
      { id: "registration-desk-staff", name: "Registration Desk Staff" },
      { id: "anchors-and-emcees", name: "Anchors & Emcees" },
      { id: "wedding-hospitality-staff", name: "Wedding Hospitality Staff" },
    ],
  },
  {
    slug: "promotional-staff",
    title: "Promotional Staff",
    text: "Brand promoters and sampling teams that get your product in front of shoppers.",
    icon: "megaphone",
    image: null,
    services: [
      { id: "brand-promoters", name: "Brand Promoters" },
      { id: "mall-promoters", name: "Mall Promoters" },
      { id: "product-sampling", name: "Product Sampling" },
      { id: "roadshow-staff", name: "Roadshow & Activation Staff" },
    ],
  },
  {
    slug: "exhibition-staff",
    title: "Exhibition Staff",
    text: "Stall staff for expos at Jio World Centre, NESCO and Bombay Exhibition Centre.",
    icon: "booth",
    image: null,
    services: [
      { id: "stall-staff", name: "Exhibition Stall Staff" },
      { id: "lead-capture", name: "Lead Capture Executives" },
      { id: "multilingual-staff", name: "Multilingual Staff & Interpreters" },
      { id: "product-demonstrators", name: "Product Demonstrators" },
    ],
  },
  {
    slug: "event-support-crew",
    title: "Event Support Crew",
    text: "Volunteers and on-ground crew that keep large events running on time.",
    icon: "crew",
    image: null,
    services: [
      { id: "event-volunteers", name: "Event Volunteers" },
      { id: "runners-backstage", name: "Runners & Backstage Crew" },
      { id: "kit-help-desk", name: "Kit & Help Desk Staff" },
      { id: "setup-crew", name: "Setup & Teardown Crew" },
    ],
  },
  {
    slug: "security-and-safety",
    title: "Security and Safety",
    text: "Trained bouncers and crowd control for events, launches and venues.",
    icon: "shield",
    image: null,
    services: [
      { id: "event-bouncers", name: "Event Bouncers" },
      { id: "crowd-control", name: "Crowd Control Staff" },
      { id: "access-control", name: "Entry & Access Control" },
    ],
  },
  {
    slug: "field-management",
    title: "Field Management",
    text: "Supervisors and auditors who manage teams and check work on the ground.",
    icon: "clipboard",
    image: null,
    services: [
      { id: "field-supervisors", name: "Field Supervisors" },
      { id: "team-leaders", name: "Team Leaders" },
      { id: "mystery-shoppers", name: "Mystery Shoppers" },
      { id: "store-audits", name: "Retail & Store Audits" },
    ],
  },
  {
    slug: "temporary-staffing",
    title: "Temporary Staffing",
    text: "Extra hands for festive peaks, store launches and short-term needs.",
    icon: "clock",
    image: null,
    services: [
      { id: "festive-manpower", name: "Festive Season Manpower" },
      { id: "retail-store-staff", name: "Retail Store Staff" },
      { id: "restaurant-delivery-support", name: "Restaurant & Delivery Support" },
    ],
  },
].map((c) => ({ ...c, href: `/services/${c.slug}` }));

// Link to one service's section on its category page
export const serviceHref = (category, service) => `${category.href}#${service.id}`;

export const servicesFaqs = [
  {
    q: "What kind of event staff can I hire from Deploymo?",
    a: "Hostesses, anchors, brand promoters, sampling staff, exhibition stall staff, multilingual staff, volunteers, bouncers, field supervisors and temporary manpower. Pick a category above to see every role in it.",
  },
  {
    q: "Which areas do you provide staff in?",
    a: "Mumbai, Navi Mumbai and Thane, including Andheri, BKC, Lower Parel, Powai, Vashi and Goregaon. Ask us about events outside these areas.",
  },
  {
    q: "Can you provide staff at short notice?",
    a: "Yes. For urgent requirements we can have staff on the way within 30 minutes in Mumbai, Navi Mumbai and Thane. Call us directly for same-day bookings.",
  },
  {
    q: "Can I book different types of staff for one event?",
    a: "Yes. Most clients book several roles together, such as hostesses, promoters and bouncers, and get one team, one point of contact and one invoice.",
  },
];
