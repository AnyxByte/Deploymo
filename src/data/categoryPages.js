// Content for each service category page at /services/<slug>.
// A category page goes live as soon as it has an entry here.
//
// SEO notes
// - seoTitle: under 60 characters, main keyword first.
// - h1 and each service's h2 carry the search phrases people use
//   ("event hostess agency in Mumbai", "brand promoters in Mumbai", …).
// - Text in [square brackets] is a placeholder: fill it before launch.
//   FAQs with placeholders are kept out of Google's FAQ data until filled.
// - heroImage / service image: optional photos, e.g. "/images/services/hostesses.jpg"

export const categoryPages = {
  "event-hospitality-staff": {
    seoTitle: "Event Hostess Agency in Mumbai | Hospitality Staff",
    seoDescription:
      "Hire event hostesses, registration desk staff, anchors and wedding hospitality staff in Mumbai, Navi Mumbai and Thane. Groomed, briefed and on time.",
    eyebrow: "Event hospitality staff",
    h1: "Event hostesses and hospitality staff in Mumbai",
    intro:
      "Your guests meet our staff before they meet your brand. Deploymo supplies groomed, briefed hostesses, registration staff, anchors and guest coordinators for corporate events, conferences, launches and weddings across Mumbai, Navi Mumbai and Thane.",
    heroImage: null,
    projects: ["ihg-hotels-hostesses", "comic-con-2026", "baka-dayro-che"],
    services: {
      "event-hostesses": {
        h2: "Event hostesses in Mumbai",
        text: "Professional hostesses who welcome guests, guide them through the venue and keep the event feeling looked after. Available in your brand uniform, formal western wear or traditional Indian attire.",
        tasks: [
          "Welcome guests at the entrance and lobby",
          "Guide guests to halls, seating and lounges",
          "Hand out kits, badges, gifts and brochures",
          "Look after VIPs, speakers and special guests",
        ],
        idealFor: ["Corporate events", "Product launches", "Award nights", "Hotel events", "Conferences"],
        cta: "Book event hostesses",
        image: null,
      },
      "registration-helpdesk-staff": {
        h2: "Registration and helpdesk staff for conferences and events",
        text: "Fast, accurate check-in so queues don't build up at the door. Our registration staff work with printed lists, QR scanners or your event app.",
        tasks: [
          "Check guests in on lists, QR codes or event apps",
          "Print and hand out badges and wristbands",
          "Manage queues and walk-in registrations",
          "Answer questions and direct guests to the right hall",
        ],
        idealFor: ["Conferences", "Seminars", "Dealer meets", "Ticketed events", "Exhibitions"],
        cta: "Book registration staff",
        image: null,
      },
      "event-anchors-emcees": {
        h2: "Anchors and emcees for corporate events",
        text: "Confident anchors who run the stage, keep the audience engaged and stick to your run order. Hosting in English, Hindi and Marathi, as we did for the Comic Con gaming zones.",
        tasks: [
          "Host the stage and keep the event on schedule",
          "Introduce speakers, awards and performances",
          "Run audience games, contests and engagement zones",
          "Coordinate cues with the sound and AV team",
        ],
        idealFor: ["Corporate events", "Award nights", "Brand activations", "Cultural events", "Gaming zones"],
        cta: "Book an anchor",
        image: null,
      },
      "wedding-private-event-hostesses": {
        h2: "Wedding and private event hostesses in Mumbai",
        text: "Welcome hostesses and guest coordinators so the family can enjoy the wedding instead of managing it. Traditional attire on request.",
        tasks: [
          "Welcome guests and help with seating",
          "Coordinate guest movement between functions",
          "Manage gift tables, return gifts and help desks",
          "Assist elderly guests and VIP family members",
        ],
        idealFor: ["Weddings", "Receptions", "Sangeet nights", "Mehendi", "Engagements"],
        cta: "Book wedding staff",
        image: null,
      },
    },
    faqs: [
      {
        q: "How much does an event hostess cost in Mumbai?",
        a: "Event hostess charges start from [₹ X] per hostess for an [8]-hour shift. The final rate depends on the hours, language skills, attire and how many hostesses you need. Share your brief and we'll send you an exact quote.",
      },
      {
        q: "Can hostesses wear our brand uniform or traditional attire?",
        a: "Yes. Hostesses can wear your brand T-shirts or uniforms, formal western wear, or traditional Indian attire such as sarees. Tell us the dress code in your brief.",
      },
      {
        q: "Do your anchors host in Hindi and Marathi?",
        a: "Yes. We have anchors who host in English, Hindi and Marathi, and can switch between them during the event.",
      },
      {
        q: "How early should I book hostesses for an event?",
        a: "Book as early as you can, especially for weekends and the wedding season. For urgent requirements, call us: we can have staff on the way within 30 minutes in Mumbai, Navi Mumbai and Thane.",
      },
    ],
  },

  "promotional-staff": {
    seoTitle: "Brand Promoters in Mumbai | Promoter Agency | Deploymo",
    seoDescription:
      "Hire brand promoters, mall promoters, product sampling staff and BTL activation teams in Mumbai, Navi Mumbai and Thane. From one store to 40+ launches.",
    eyebrow: "Promotional staff",
    h1: "Brand promoters and promotional staff in Mumbai",
    intro:
      "Promoters who actually sell. Deploymo supplies trained brand promoters, mall promoters, sampling staff and BTL activation teams for product launches, in-store promotions and store openings across Mumbai, Navi Mumbai and Thane.",
    heroImage: null,
    projects: ["zeno-health-btl", "froodelite-uppercrust-2026"],
    services: {
      "brand-promoters": {
        h2: "Brand promoters in Mumbai",
        text: "Promoters who learn your product, pitch it clearly and turn interest into trials and sales. Briefed on your offers and talking points before every deployment.",
        tasks: [
          "Pitch your product and explain offers",
          "Drive trials, sign-ups and direct sales",
          "Collect customer leads and feedback",
          "Report daily footfall and conversions",
        ],
        idealFor: ["Product launches", "In-store promotions", "Supermarkets", "Electronics stores", "Pharmacies"],
        cta: "Hire brand promoters",
        image: null,
      },
      "mall-promoters": {
        h2: "Mall promoters for kiosks and activations",
        text: "Energetic promoters for mall kiosks, atrium activations and weekend campaigns in malls across Mumbai, from Lower Parel and Andheri to Malad and Thane.",
        tasks: [
          "Stop shoppers and draw them to your kiosk",
          "Run contests, spin-the-wheel games and giveaways",
          "Demonstrate products and register leads",
          "Keep the activation area tidy and stocked",
        ],
        idealFor: ["Mall kiosks", "Atrium activations", "Weekend campaigns", "Festive promotions"],
        cta: "Hire mall promoters",
        image: null,
      },
      "product-sampling-staff": {
        h2: "Product sampling staff in Mumbai",
        text: "Sampling teams for food, beverage, FMCG and D2C brands. At the UpperCrust Food & Wine Show our staff ran hot and iced tisane sampling and sold directly at the counter.",
        tasks: [
          "Run sampling counters with proper hygiene",
          "Explain the product while customers taste it",
          "Convert sampling into on-the-spot sales",
          "Track stock used and record customer feedback",
        ],
        idealFor: ["FMCG brands", "Food & beverage", "Supermarkets", "Housing societies", "Food expos"],
        cta: "Hire sampling staff",
        image: null,
      },
      "btl-activation-staff": {
        h2: "BTL activation staff in Mumbai",
        text: "On-ground teams for BTL campaigns: leaflet distribution, lookwalkers and society activations. For Zeno Health we covered 40+ new store launches across Mumbai, Thane and Navi Mumbai.",
        tasks: [
          "Leaflet and coupon distribution in target areas",
          "Lookwalkers and branded walking promotions",
          "Society, market and street activations",
          "Store-launch promotions in the neighbourhood",
        ],
        idealFor: ["Store openings", "BTL campaigns", "Society activations", "Local launches"],
        cta: "Plan a BTL campaign",
        image: null,
      },
    },
    faqs: [
      {
        q: "How much does a brand promoter cost per day in Mumbai?",
        a: "Brand promoter charges start from [₹ X] per promoter per day for an [8]-hour shift. The rate depends on the hours, the type of promotion, language skills and the number of promoters. Share your brief for an exact quote.",
      },
      {
        q: "What is the difference between a brand promoter and sampling staff?",
        a: "A brand promoter pitches and sells your product, while sampling staff focus on letting people try it. Many campaigns combine both: sampling to get attention and promoters to convert it into sales.",
      },
      {
        q: "Can your promoters handle direct sales?",
        a: "Yes. We supply promoter-cum-sales staff who pitch the product and handle counter sales, as we did for Froodelite at the UpperCrust Food & Wine Show.",
      },
      {
        q: "Do you provide promoters outside Mumbai city?",
        a: "Yes. We cover Mumbai, Navi Mumbai and Thane, including areas like Dombivli, Vashi and Thane West, and can run the same campaign across many locations at once.",
      },
    ],
  },

  "exhibition-staff": {
    seoTitle: "Exhibition Stall Staff in Mumbai | Expo Hostesses",
    seoDescription:
      "Hire exhibition and trade show staff, booth attendants, lead retrieval staff, product demonstrators and setup crew for expos at Jio World Centre, NESCO and WTC.",
    eyebrow: "Exhibition staff",
    h1: "Exhibition and expo stall staff in Mumbai",
    intro:
      "A busy stall needs people who can stop visitors, start conversations and capture leads. Deploymo supplies trade show staff, booth attendants, lead retrieval staff, product demonstrators and stand setup crew for exhibitions at Jio World Centre, NESCO, World Trade Centre and other venues in Mumbai.",
    heroImage: null,
    projects: ["froodelite-uppercrust-2026", "comic-con-2026"],
    services: {
      "exhibition-trade-show-staff": {
        h2: "Exhibition and trade show staff in Mumbai",
        text: "Stall staff who greet visitors, explain what you do and keep your stall busy from opening to close. We keep the same team for every day of a multi-day show.",
        tasks: [
          "Greet visitors and invite them into the stall",
          "Explain your products and hand out brochures",
          "Manage stall flow during busy hours",
          "Keep the stall neat, stocked and presentable",
        ],
        idealFor: ["Trade shows", "Consumer expos", "Food & wine shows", "Auto expos", "Property exhibitions"],
        cta: "Staff your stall",
        image: null,
      },
      "lead-retrieval-staff": {
        h2: "Lead retrieval staff for exhibitions",
        text: "Staff who qualify visitors and capture complete, usable leads, so your sales team has a list to follow up after the show.",
        tasks: [
          "Capture leads on forms, tablets or badge scanners",
          "Ask your qualifying questions to sort hot leads",
          "Book meetings and demos with your sales team",
          "Share a daily lead count and summary",
        ],
        idealFor: ["B2B trade shows", "Industry exhibitions", "Real estate expos", "Education fairs"],
        cta: "Hire lead retrieval staff",
        image: null,
      },
      "booth-stall-attendants": {
        h2: "Booth and stall attendants",
        text: "Attendants who look after your booth all day: welcoming visitors, handing out brochures and samples, and keeping the stall tidy while your team talks to buyers.",
        tasks: [
          "Welcome visitors and hand out brochures",
          "Manage queues and visitor flow at the stall",
          "Keep the stall stocked, clean and presentable",
          "Look after the stall during your team's breaks",
        ],
        idealFor: ["Trade shows", "Consumer expos", "Food & wine shows", "Education fairs"],
        cta: "Hire stall attendants",
        image: null,
      },
      "technical-product-demonstrators": {
        h2: "Technical product demonstrators for exhibitions",
        text: "Staff trained on your product who run live demos, answer questions and hand interested visitors over to your sales team.",
        tasks: [
          "Run live product demos at set times",
          "Let visitors try the product hands-on",
          "Answer common questions about features and pricing",
          "Pass interested buyers to your sales team",
        ],
        idealFor: ["Electronics", "Appliances", "Kitchen & food products", "Software & gadgets"],
        cta: "Hire demonstrators",
        image: null,
      },
    },
    faqs: [
      {
        q: "How much does exhibition stall staff cost in Mumbai?",
        a: "Exhibition staff charges start from [₹ X] per person per day. The rate depends on the role, show hours, number of days and language skills. Share the show name, dates and stall size for an exact quote.",
      },
      {
        q: "Which exhibition venues in Mumbai do you cover?",
        a: "All major venues in Mumbai, Navi Mumbai and Thane, including Jio World Convention Centre in BKC, Bombay Exhibition Centre (NESCO) in Goregaon and World Trade Centre in Cuffe Parade.",
      },
      {
        q: "Can I get the same staff for every day of a multi-day show?",
        a: "Yes. We keep the same team for the full show wherever possible, so they learn your product once and get better each day.",
      },
      {
        q: "Do you provide interpreters for foreign visitors?",
        a: "Yes. We provide multilingual staff and interpreters, including Mandarin and other foreign-language speakers, for international trade shows and delegations.",
      },
    ],
  },
};
