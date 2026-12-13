// Our Work: projects Deploymo has staffed.
//
// Photos and videos are picked up AUTOMATICALLY from
//   public/work/<slug>/
// Drop .jpg/.jpeg/.png/.webp photos and .mp4/.webm videos into the project's
// folder and they appear on the page. Files show in name order, so number
// them (01.jpg, 02.jpg, 03.mp4 …). A file called cover.jpg is used as the card
// image. For a video thumbnail, add a photo with the same name + "-poster"
// (e.g. 03.mp4 + 03-poster.jpg).
//
// Keep summaries short: one or two lines. The order here is the order on the page.

export const projectCategories = ["Events", "Exhibitions", "BTL & activations", "Hospitality", "Retail & festive"];

export const projects = [
  {
    slug: "tata-mumbai-marathon-2026",
    brand: "Tata Mumbai Marathon",
    title: "Large-scale volunteer deployment",
    category: "Events",
    summary: "Volunteers arranged and deployed across the event to support one of India's biggest sporting events.",
    stat: { value: "270+", label: "volunteers in one day" },
    date: "18 January 2026",
    location: "Mumbai",
    services: ["Marathon volunteers", "Large-scale deployment", "On-ground event staff"],
    featured: true,
  },
  {
    slug: "zomato-festive-season",
    brand: "Zomato",
    title: "Festive season manpower for sweet shops",
    category: "Retail & festive",
    summary: "Temporary staff across sweet shops in Mumbai to handle the festive rush of online orders: acceptance, packing and dispatch.",
    stat: { value: "200+", label: "staff in a single day" },
    date: "Festive season",
    location: "Multiple locations, Mumbai",
    services: ["Festive manpower", "Order packing & dispatch", "Multi-location staffing"],
  },
  {
    slug: "zeno-health-btl",
    brand: "Zeno Health",
    title: "BTL campaign for new store openings",
    category: "BTL & activations",
    summary: "Leaflet distribution teams and lookwalkers promoting new store launches across the MMR, including Dombivli and Belavali.",
    stat: { value: "40+", label: "new stores covered" },
    date: "Store launch campaign",
    location: "Mumbai, Thane & Navi Mumbai",
    services: ["Promoter staffing", "Leaflet distribution", "Lookwalkers"],
  },
  {
    slug: "comic-con-2026",
    brand: "Comic Con 2026–27",
    title: "Multilingual anchor for gaming zones",
    category: "Events",
    summary: "A live anchor hosting the Zombie Cricket and Alien Football gaming zones in English, Hindi and Marathi.",
    stat: { value: "3", label: "languages hosted in" },
    date: "28–29 November 2026",
    location: "Navi Mumbai",
    services: ["Event anchoring", "Multilingual hosting", "Audience engagement"],
  },
  {
    slug: "froodelite-uppercrust-2026",
    brand: "Froodelite",
    title: "Promoter-cum-sales staff at UpperCrust Food & Wine Show",
    category: "Exhibitions",
    summary: "Stall staff running hot and iced tisane sampling, pitching the range and driving direct counter sales.",
    stat: { value: "3", label: "days at the show" },
    date: "4–6 December 2026",
    location: "World Trade Centre, Cuffe Parade",
    services: ["Exhibition promoters", "Product sampling", "Direct sales"],
  },
  {
    slug: "ihg-hotels-hostesses",
    brand: "IHG Hotels & Resorts",
    title: "Hostess staffing for a corporate event",
    category: "Hospitality",
    summary: "Professional hostesses in traditional Indian attire for the event's guest-facing hospitality.",
    stat: null,
    date: "29 October",
    location: "IFBE, Mumbai",
    services: ["Event hostesses", "Guest hospitality"],
  },
  {
    slug: "baka-dayro-che",
    brand: "Baka Dayro CHE!",
    title: "Event staff and hosts for a Gujarati cultural evening",
    category: "Events",
    summary: "Event management staff and male and female hosts for an evening of folk music, Dayro, ghazals and comedy.",
    stat: null,
    date: "10 December 2026",
    location: "Vishnudas Bhave Natyagruha, Vashi",
    services: ["Event management staff", "Male & female hosts", "Cultural event staffing"],
  },
];
