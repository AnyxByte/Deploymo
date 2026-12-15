// Deploymo's official service list: 7 categories, 71 services
// (from "Deploymo Services List", Dec 2026).
//
// Each category has its own page at /services/<slug>. Every service has a
// spot on that page at #<id>, so /services/promotional-staff#mall-promoters
// jumps straight to it.
//
// popular: true → shown under the card on the Services page and given a full
//                 section on the category page (keep 3–4 per category).
// text          → one line describing the service, shown on the category page.
// image         → optional card photo, e.g. "/images/services/promotional-staff.jpg"
//                 (landscape, 1200px wide, ~150 KB). null shows the icon.
//
// Edit this file only: the Services page, category pages, menu, homepage,
// footer and quote form all read from here.

const categories = [
  {
    slug: "event-hospitality-staff",
    title: "Event Hospitality Staff",
    text: "Hostesses, anchors and guest coordinators who welcome and look after your guests.",
    icon: "hospitality",
    image: null,
    services: [
      {
        id: "event-hostesses",
        name: "Event Hostesses and Hosts",
        popular: true,
        text: "Groomed hostesses and hosts who welcome guests and look after them through the event.",
      },
      {
        id: "registration-helpdesk-staff",
        name: "Registration and Helpdesk Staff",
        popular: true,
        text: "Check-in, badges and help desks that keep entry queues short and guests informed.",
      },
      {
        id: "ushers-guest-greeters",
        name: "Ushers and Guest Greeters",
        text: "Staff who greet guests at the door and show them to halls, seats and tables.",
      },
      {
        id: "vip-speaker-hosts",
        name: "VIP and Speaker Hosts",
        text: "Dedicated hosts who look after chief guests, speakers and VIPs from arrival to exit.",
      },
      {
        id: "event-anchors-emcees",
        name: "Event Anchors and Emcees",
        popular: true,
        text: "Anchors who run the stage, engage the audience and keep the show on schedule.",
      },
      {
        id: "luxury-vip-event-staff",
        name: "Luxury and VIP Event Staff",
        text: "Polished, experienced staff for premium launches, private previews and luxury brands.",
      },
      {
        id: "translators-interpreters",
        name: "Translators and Interpreters",
        text: "Interpreters for foreign guests and delegations, including Mandarin and other languages.",
      },
      {
        id: "airport-guest-transfer-assistants",
        name: "Airport and Guest-Transfer Assistants",
        text: "Staff who receive guests at the airport or station and escort them to the hotel or venue.",
      },
      {
        id: "influencer-guest-coordination",
        name: "Influencer and Guest Coordination Staff",
        text: "Coordinators who manage influencer and guest lists, arrivals and on-site schedules.",
      },
      {
        id: "guest-relations-executives",
        name: "Guest Relations Executives",
        text: "Guest relations staff who handle requests and keep guests happy throughout the event.",
      },
      {
        id: "accreditation-badge-desk",
        name: "Accreditation and Badge Desk Staff",
        text: "Staff who verify passes and issue media, delegate and exhibitor badges.",
      },
      {
        id: "wedding-private-event-hostesses",
        name: "Wedding and Private Event Hostesses",
        popular: true,
        text: "Welcome hostesses and guest coordinators for weddings, receptions and private parties.",
      },
      {
        id: "fashion-show-staff",
        name: "Fashion Show Staff: Dressers and Backstage Assistants",
        text: "Dressers and backstage assistants who keep outfit changes and model line-ups on time.",
      },
    ],
  },
  {
    slug: "promotional-staff",
    title: "Promotional Staff",
    text: "Brand promoters, sampling and BTL teams that get your product in front of buyers.",
    icon: "megaphone",
    image: null,
    services: [
      {
        id: "brand-promoters",
        name: "Brand Promoters",
        popular: true,
        text: "Promoters who learn your product and turn interest into trials and sales.",
      },
      {
        id: "sales-in-store-promoters",
        name: "Sales and In-Store Promoters",
        text: "In-store promoters who sell your brand at the shelf in supermarkets and retail stores.",
      },
      {
        id: "mall-promoters",
        name: "Mall Promoters",
        popular: true,
        text: "Promoters for mall kiosks, atrium activations and weekend campaigns.",
      },
      {
        id: "product-sampling-staff",
        name: "Product Sampling Staff",
        popular: true,
        text: "Sampling teams who let shoppers try your product and convert tastings into sales.",
      },
      {
        id: "roadshow-staff",
        name: "Roadshow Staff",
        text: "Teams that travel with your roadshow and run activations at every stop.",
      },
      {
        id: "flyer-distribution-staff",
        name: "Flyer Distribution Staff",
        text: "Flyer and leaflet distribution in markets, stations, societies and target areas.",
      },
      {
        id: "models",
        name: "Models",
        text: "Models for product launches, auto shows, brand shoots and stage presentations.",
      },
      {
        id: "brand-ambassadors",
        name: "Brand Ambassadors",
        text: "Brand ambassadors who represent your brand at events and campaigns.",
      },
      {
        id: "mascots-costume-characters",
        name: "Mascots and Costume Characters",
        text: "Mascot and costume performers for kids' zones, launches and mall events.",
      },
      {
        id: "kiosk-stall-activation-staff",
        name: "Kiosk and Stall Activation Staff",
        text: "Staff who run your kiosk or stall, draw crowds and capture leads.",
      },
      {
        id: "gift-merchandise-distribution",
        name: "Gift and Merchandise Distribution Staff",
        text: "Staff who hand out gifts, goodies and branded merchandise to the right audience.",
      },
      {
        id: "door-to-door-promoters",
        name: "Door-to-Door Promoters and Canvassers",
        text: "Canvassers who promote your product or service door to door in housing societies.",
      },
      {
        id: "merchandise-stall-sales-staff",
        name: "Merchandise Stall Sales Staff",
        text: "Sales staff for merchandise stalls at concerts, sports events and shows.",
      },
      {
        id: "btl-activation-staff",
        name: "BTL Activation Staff",
        popular: true,
        text: "On-ground BTL teams for store launches, society activations and local campaigns.",
      },
      {
        id: "vehicle-branding-van-promotion",
        name: "Vehicle Branding and Van Promotion Staff",
        text: "Promoters who travel with branded vans and run activations at each stop.",
      },
      {
        id: "product-demonstrators",
        name: "Product Demonstrators",
        text: "Demonstrators who show how your product works and answer buyers' questions.",
      },
      {
        id: "lead-generation-signup-staff",
        name: "Lead Generation and Sign-Up Staff",
        text: "Staff who collect leads, app installs, sign-ups and registrations on the ground.",
      },
      {
        id: "fan-engagement-staff",
        name: "Fan Engagement Staff for Sports Events",
        text: "Staff who run fan zones, contests and giveaways at matches and sports events.",
      },
      {
        id: "digital-qr-scan-promoters",
        name: "Digital Campaign and QR Scan Promoters",
        text: "Promoters who drive QR scans, app downloads and digital sign-ups on the spot.",
      },
    ],
  },
  {
    slug: "exhibition-staff",
    title: "Exhibition Staff",
    text: "Stall staff for expos at Jio World Centre, NESCO and World Trade Centre.",
    icon: "booth",
    image: null,
    services: [
      {
        id: "exhibition-trade-show-staff",
        name: "Exhibition and Trade Show Staff",
        popular: true,
        text: "Stall staff and expo hostesses who greet visitors and keep your stall busy.",
      },
      {
        id: "booth-stall-attendants",
        name: "Booth and Stall Attendants",
        popular: true,
        text: "Attendants who manage the booth, hand out brochures and look after visitors.",
      },
      {
        id: "stand-setup-dismantling-crew",
        name: "Exhibition Stand Setup and Dismantling Crew",
        text: "Crew who help set up your stand before the show and pack it down after.",
      },
      {
        id: "stall-branding-display-crew",
        name: "Stall Branding and Display Crew",
        text: "Crew who put up branding, arrange displays and keep the stall presentable.",
      },
      {
        id: "technical-product-demonstrators",
        name: "Technical Product Demonstrators",
        popular: true,
        text: "Demonstrators trained on technical products who run live demos for visitors.",
      },
      {
        id: "lead-retrieval-staff",
        name: "Lead Retrieval Staff",
        popular: true,
        text: "Staff who scan badges, qualify visitors and capture leads for your sales team.",
      },
    ],
  },
  {
    slug: "event-support-crew",
    title: "Event Support Crew",
    text: "Volunteers and on-ground crew that keep large events running on time.",
    icon: "crew",
    image: null,
    services: [
      {
        id: "production-av-crew",
        name: "Production and AV Crew",
        text: "Crew who support sound, light, stage and AV setup during the event.",
      },
      {
        id: "setup-load-in-out-crew",
        name: "Setup and Load-In/Load-Out Crew",
        popular: true,
        text: "Crew for loading, setup and teardown before and after the event.",
      },
      {
        id: "parking-valet-staff",
        name: "Parking and Valet Staff",
        text: "Parking marshals and valet staff who manage guest cars at the venue.",
      },
      {
        id: "housekeeping-staff",
        name: "Housekeeping Staff",
        text: "Housekeeping staff who keep halls, washrooms and lounges clean throughout.",
      },
      {
        id: "event-volunteers",
        name: "Event Volunteers",
        popular: true,
        text: "Volunteers for marathons, festivals and large public events, including 270+ in one day for the Tata Mumbai Marathon.",
      },
      {
        id: "ticketing-box-office-staff",
        name: "Ticketing and Box Office Staff",
        text: "Staff who sell and scan tickets and manage the box office and entry gates.",
      },
      {
        id: "ground-runners-coordinators",
        name: "Ground Runners and Event Coordinators",
        popular: true,
        text: "Runners and coordinators who move people, material and messages across the venue.",
      },
      {
        id: "social-media-content-crew",
        name: "Social Media and Content Crew",
        text: "Crew who shoot photos, reels and live updates for your social media.",
      },
      {
        id: "artist-liaison-backstage",
        name: "Artist Liaison and Backstage Coordinators",
        popular: true,
        text: "Coordinators who look after artists and manage the green room and backstage.",
      },
      {
        id: "stage-managers-show-callers",
        name: "Stage Managers and Show Callers",
        text: "Stage managers who run the show flow and call cues for the crew.",
      },
    ],
  },
  {
    slug: "security-and-safety",
    title: "Security and Safety",
    text: "Trained bouncers, crowd and queue management for events and venues.",
    icon: "shield",
    image: null,
    services: [
      {
        id: "event-security-bouncers",
        name: "Event Security and Bouncers",
        popular: true,
        text: "Trained bouncers and security staff for entries, stages, VIP areas and venues.",
      },
      {
        id: "crowd-management",
        name: "Crowd Management",
        popular: true,
        text: "Staff who plan and manage crowd flow so large events stay safe and orderly.",
      },
      {
        id: "queue-management-staff",
        name: "Queue Management Staff",
        popular: true,
        text: "Staff who manage queues at entries, counters, launches and sales.",
      },
    ],
  },
  {
    slug: "field-management",
    title: "Field Management",
    text: "Supervisors, auditors and field teams who manage work on the ground.",
    icon: "clipboard",
    image: null,
    services: [
      {
        id: "supervisors-team-leaders",
        name: "Supervisors and Team Leaders",
        popular: true,
        text: "Supervisors who lead your on-ground teams and report back on the day.",
      },
      {
        id: "mystery-shoppers-audit-staff",
        name: "Mystery Shoppers and Audit Staff",
        popular: true,
        text: "Mystery shoppers and auditors who check your stores, staff and displays.",
      },
      {
        id: "survey-data-collection-staff",
        name: "Survey and Data Collection Staff",
        popular: true,
        text: "Field staff who run surveys and collect accurate data on paper or apps.",
      },
      {
        id: "field-sales-executives",
        name: "Field Sales Executives",
        text: "Field sales staff who visit shops, offices and customers to sell for you.",
      },
      {
        id: "retail-merchandisers",
        name: "Retail Merchandisers",
        popular: true,
        text: "Merchandisers who keep your products stocked and displayed right in stores.",
      },
      {
        id: "promoter-supervisors",
        name: "Promoter Supervisors",
        text: "Supervisors who manage promoter teams across stores and locations.",
      },
    ],
  },
  {
    slug: "temporary-staffing",
    title: "Temporary Staffing",
    text: "Short-term manpower for festive peaks, store launches, offices and urgent needs.",
    icon: "clock",
    image: null,
    services: [
      {
        id: "temporary-casual-staff",
        name: "Temporary and Casual Staff",
        text: "Temporary staff for a day, a week or a season, without long-term hiring.",
      },
      {
        id: "short-term-event-manpower",
        name: "Short-Term Event Manpower",
        text: "Manpower for one-off events, launches and short campaigns.",
      },
      {
        id: "peak-season-leave-cover",
        name: "Peak-Season and Leave Cover Staff",
        popular: true,
        text: "Extra staff for festive rushes and cover when your team is on leave.",
      },
      {
        id: "urgent-staff-deployment",
        name: "Urgent Staff Deployment",
        popular: true,
        text: "Staff on the way within 30 minutes for last-minute needs and no-shows.",
      },
      {
        id: "telecallers",
        name: "Telecallers",
        text: "Telecallers for lead calling, confirmations, follow-ups and surveys.",
      },
      {
        id: "data-entry-back-office",
        name: "Data Entry and Back-Office Staff",
        text: "Data entry and back-office staff for short projects and backlogs.",
      },
      {
        id: "retail-sales-staff",
        name: "Retail and Sales Staff",
        text: "Retail and sales staff for stores, pop-ups and seasonal sales.",
      },
      {
        id: "bulk-manpower-large-events",
        name: "Bulk Manpower for Large Events",
        popular: true,
        text: "Hundreds of staff in a single day, as with 200+ staff for Zomato's festive season.",
      },
      {
        id: "technical-support-helpdesk",
        name: "Technical Support and Helpdesk Staff",
        text: "Helpdesk staff who support users with apps, devices and registrations.",
      },
      {
        id: "receptionists-front-office",
        name: "Receptionists and Front-Office Staff",
        text: "Receptionists and front-office staff for offices, clinics and events.",
      },
      {
        id: "admin-office-assistants",
        name: "Admin and Office Assistants",
        text: "Admin and office assistants for short-term office support.",
      },
      {
        id: "cashiers-billing-staff",
        name: "Cashiers and Billing Staff",
        text: "Cashiers and billing staff for stores, stalls and event counters.",
      },
      {
        id: "shop-floor-store-staff",
        name: "Shop-Floor and Store Staff",
        popular: true,
        text: "Shop-floor staff for store launches, sales and festive peaks.",
      },
      {
        id: "general-helpers-labour",
        name: "General Helpers and Unskilled Labour",
        text: "Helpers for loading, packing, shifting and general work.",
      },
    ],
  },
];

export const serviceCategories = categories.map((c) => ({
  ...c,
  href: `/services/${c.slug}`,
}));

export const totalServices = serviceCategories.reduce(
  (n, c) => n + c.services.length,
  0,
);

// The 3–4 services shown under each card and given full sections
export const popularServices = (category) =>
  category.services.filter((s) => s.popular).slice(0, 4);

// Link to one service's spot on its category page
export const serviceHref = (category, service) =>
  `${category.href}#${service.id}`;

export const servicesFaqs = [
  {
    q: "What kind of event staff can I hire from Deploymo?",
    a: `${totalServices} types of staff across 7 categories: hostesses, anchors, brand promoters, sampling staff, exhibition staff, event crew, volunteers, bouncers, field teams and temporary manpower. Open a category above to see every role in it.`,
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
