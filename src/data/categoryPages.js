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
        idealFor: [
          "Corporate events",
          "Product launches",
          "Award nights",
          "Hotel events",
          "Conferences",
        ],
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
        idealFor: [
          "Conferences",
          "Seminars",
          "Dealer meets",
          "Ticketed events",
          "Exhibitions",
        ],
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
        idealFor: [
          "Corporate events",
          "Award nights",
          "Brand activations",
          "Cultural events",
          "Gaming zones",
        ],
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
        idealFor: [
          "Weddings",
          "Receptions",
          "Sangeet nights",
          "Mehendi",
          "Engagements",
        ],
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
        idealFor: [
          "Product launches",
          "In-store promotions",
          "Supermarkets",
          "Electronics stores",
          "Pharmacies",
        ],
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
        idealFor: [
          "Mall kiosks",
          "Atrium activations",
          "Weekend campaigns",
          "Festive promotions",
        ],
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
        idealFor: [
          "FMCG brands",
          "Food & beverage",
          "Supermarkets",
          "Housing societies",
          "Food expos",
        ],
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
        idealFor: [
          "Store openings",
          "BTL campaigns",
          "Society activations",
          "Local launches",
        ],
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
        idealFor: [
          "Trade shows",
          "Consumer expos",
          "Food & wine shows",
          "Auto expos",
          "Property exhibitions",
        ],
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
        idealFor: [
          "B2B trade shows",
          "Industry exhibitions",
          "Real estate expos",
          "Education fairs",
        ],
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
        idealFor: [
          "Trade shows",
          "Consumer expos",
          "Food & wine shows",
          "Education fairs",
        ],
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
        idealFor: [
          "Electronics",
          "Appliances",
          "Kitchen & food products",
          "Software & gadgets",
        ],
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

  "event-support-crew": {
    seoTitle: "Event Crew & Volunteers in Mumbai | Event Support Staff",
    seoDescription:
      "Hire event volunteers, setup and load-in crew, ground runners and backstage coordinators in Mumbai, Navi Mumbai and Thane. 270+ volunteers in a single day.",
    eyebrow: "Event support crew",
    h1: "Event crew and volunteers in Mumbai",
    intro:
      "Big events run on the people nobody sees. Deploymo supplies setup crew, volunteers, ground runners, backstage coordinators and on-ground support for marathons, concerts, festivals and corporate events across Mumbai, Navi Mumbai and Thane.",
    heroImage: null,
    projects: ["tata-mumbai-marathon-2026", "baka-dayro-che"],
    services: {
      "setup-load-in-out-crew": {
        h2: "Setup and load-in / load-out crew",
        text: "Crew who get the venue ready on time and clear it fast after the event, so your production team isn't short of hands at the busiest hours.",
        tasks: [
          "Unload and move material, furniture and equipment",
          "Help set up stages, stalls, seating and branding",
          "Pack down and load out after the event",
          "Work early mornings and late nights to your schedule",
        ],
        idealFor: [
          "Concerts",
          "Exhibitions",
          "Corporate events",
          "Weddings",
          "Festivals",
        ],
        cta: "Book setup crew",
        image: null,
      },
      "event-volunteers": {
        h2: "Event volunteers in Mumbai",
        text: "Volunteers for marathons, festivals and public events, briefed on their zones and duties before the day. For the Tata Mumbai Marathon we deployed 270+ volunteers in a single day.",
        tasks: [
          "Man water stations, kit counters and help desks",
          "Guide participants and visitors along routes and zones",
          "Support registrations, bib and kit distribution",
          "Report issues to your event control team",
        ],
        idealFor: [
          "Marathons",
          "Sports events",
          "Festivals",
          "Public events",
          "Cultural events",
        ],
        cta: "Book event volunteers",
        image: null,
      },
      "ground-runners-coordinators": {
        h2: "Ground runners and event coordinators",
        text: "Runners and coordinators who keep things moving on the ground: passing messages, moving material and making sure every zone has what it needs.",
        tasks: [
          "Carry messages, material and supplies across the venue",
          "Coordinate between zones, vendors and the control room",
          "Track timings and keep the run order on schedule",
          "Handle last-minute requests from the client team",
        ],
        idealFor: [
          "Large events",
          "Award nights",
          "Conferences",
          "Concerts",
          "Brand launches",
        ],
        cta: "Book runners",
        image: null,
      },
      "artist-liaison-backstage": {
        h2: "Artist liaison and backstage coordinators",
        text: "Coordinators who look after performers and speakers backstage, so artists are ready, on time and looked after from arrival to exit.",
        tasks: [
          "Receive artists and guide them to green rooms",
          "Manage green room supplies and riders",
          "Call artists to stage on time with the show caller",
          "Keep backstage areas clear of unauthorised people",
        ],
        idealFor: [
          "Concerts",
          "Cultural evenings",
          "Award nights",
          "Comedy shows",
          "College fests",
        ],
        cta: "Book backstage staff",
        image: null,
      },
    },
    faqs: [
      {
        q: "How much does event crew or volunteer staffing cost in Mumbai?",
        a: "Event crew and volunteer charges start from [₹ X] per person per day. The rate depends on the role, shift length, early-morning or night hours and the number of people. Share your event details for an exact quote.",
      },
      {
        q: "Can you provide hundreds of volunteers for one event?",
        a: "Yes. We deployed 270+ volunteers in a single day for the Tata Mumbai Marathon, with zone-wise briefing and team leaders.",
      },
      {
        q: "Do you provide crew for early-morning setup and late-night pack-down?",
        a: "Yes. Setup and load-out crew work to your production schedule, including early mornings, overnight setups and late-night load-outs.",
      },
      {
        q: "Will the volunteers be briefed before the event?",
        a: "Yes. Every team gets a briefing on the event, their zones and duties before deployment, and team leaders on the day.",
      },
    ],
  },

  "security-and-safety": {
    seoTitle: "Event Bouncers & Security Staff in Mumbai | Deploymo",
    seoDescription:
      "Hire event bouncers, crowd management and queue management staff in Mumbai, Navi Mumbai and Thane for concerts, launches, weddings and corporate events.",
    eyebrow: "Security and safety",
    h1: "Event bouncers and security staff in Mumbai",
    intro:
      "A safe event is one where nobody notices security. Deploymo supplies bouncers, crowd management teams and queue management staff for concerts, launches, weddings, college fests and corporate events across Mumbai, Navi Mumbai and Thane.",
    heroImage: null,
    projects: [],
    services: {
      "event-security-bouncers": {
        h2: "Event bouncers and security staff",
        text: "Bouncers and security staff for entry gates, stages, VIP areas and backstage, who are firm when they need to be and polite with your guests.",
        tasks: [
          "Control entry and check passes, tickets and bags",
          "Guard stages, VIP areas and backstage",
          "Handle unruly guests calmly and quickly",
          "Work with venue security and your event team",
        ],
        idealFor: [
          "Concerts",
          "Club nights",
          "Weddings",
          "Brand launches",
          "College fests",
        ],
        cta: "Book bouncers",
        image: null,
      },
      "crowd-management": {
        h2: "Crowd management staff for events",
        text: "Teams who plan and manage how people move through your venue, so entries, exits and busy zones stay safe and orderly even at peak hours.",
        tasks: [
          "Plan crowd flow with your event team before the day",
          "Manage barricades, lanes and one-way routes",
          "Spread crowds at stages, counters and exits",
          "Respond quickly to crowding and emergencies",
        ],
        idealFor: [
          "Concerts",
          "Festivals",
          "Sports events",
          "Religious events",
          "Public gatherings",
        ],
        cta: "Plan crowd management",
        image: null,
      },
      "queue-management-staff": {
        h2: "Queue management staff",
        text: "Staff who keep queues short, orderly and friendly at entries, counters, product launches and sale days.",
        tasks: [
          "Set up and manage queue lanes and barriers",
          "Guide people to the right counter or entry",
          "Hand out tokens and manage waiting times",
          "Keep queues calm during busy launches and sales",
        ],
        idealFor: [
          "Product launches",
          "Store openings",
          "Sale days",
          "Ticket counters",
          "Registrations",
        ],
        cta: "Book queue staff",
        image: null,
      },
    },
    faqs: [
      {
        q: "How much do event bouncers cost in Mumbai?",
        a: "Event bouncer charges start from [₹ X] per bouncer for an [8]-hour shift. The rate depends on the event type, hours, number of bouncers and whether you need male or female security. Share your event details for an exact quote.",
      },
      {
        q: "Do you provide female bouncers and security staff?",
        a: "[Yes. We provide female security staff for frisking, women's entry lanes and events with a large female audience.]",
      },
      {
        q: "How many bouncers do I need for my event?",
        a: "It depends on the number of guests, entry points and the type of event. Tell us your guest count and venue layout and we'll suggest the right number of bouncers and crowd staff.",
      },
      {
        q: "Can you handle security for a concert or large public event?",
        a: "Yes. We combine bouncers, crowd management and queue staff into one team, and work alongside the venue's security and your event control room.",
      },
    ],
  },

  "field-management": {
    seoTitle: "Field Staff, Supervisors & Merchandisers in Mumbai",
    seoDescription:
      "Hire field supervisors, mystery shoppers, survey staff and retail merchandisers in Mumbai, Navi Mumbai and Thane. On-ground teams that report back accurately.",
    eyebrow: "Field management",
    h1: "Field staff, supervisors and merchandisers in Mumbai",
    intro:
      "Work done on the ground is only useful if someone checks it. Deploymo supplies supervisors, mystery shoppers, survey and data collection staff, field sales executives and retail merchandisers across Mumbai, Navi Mumbai and Thane.",
    heroImage: null,
    projects: ["zeno-health-btl"],
    services: {
      "supervisors-team-leaders": {
        h2: "Field supervisors and team leaders",
        text: "Supervisors who lead your on-ground teams, keep them on task and send you clear reports, so you know what happened without being there.",
        tasks: [
          "Brief and lead teams at each location",
          "Track attendance, timings and performance",
          "Solve problems on the spot and escalate when needed",
          "Send daily reports with photos and numbers",
        ],
        idealFor: [
          "BTL campaigns",
          "Multi-store promotions",
          "Large events",
          "Field projects",
        ],
        cta: "Hire supervisors",
        image: null,
      },
      "mystery-shoppers-audit-staff": {
        h2: "Mystery shoppers and retail audit staff",
        text: "Mystery shoppers and auditors who visit your stores as real customers and report honestly on service, staff, displays and stock.",
        tasks: [
          "Visit stores as customers and rate the experience",
          "Check staff behaviour, product knowledge and offers",
          "Audit displays, pricing, branding and stock",
          "Submit reports with photos against your checklist",
        ],
        idealFor: [
          "Retail chains",
          "Restaurants",
          "Showrooms",
          "Bank branches",
          "Franchise brands",
        ],
        cta: "Plan a store audit",
        image: null,
      },
      "survey-data-collection-staff": {
        h2: "Survey and data collection staff",
        text: "Field staff who run surveys and collect data accurately, on paper or on your app, in markets, housing societies, stores and offices.",
        tasks: [
          "Run face-to-face surveys with your questionnaire",
          "Collect data on tablets, phones or paper forms",
          "Cover target areas, societies and stores",
          "Hit daily response targets with checked data",
        ],
        idealFor: [
          "Market research",
          "Customer feedback",
          "Area mapping",
          "Product research",
        ],
        cta: "Hire survey staff",
        image: null,
      },
      "retail-merchandisers": {
        h2: "Retail merchandisers in Mumbai",
        text: "Merchandisers who visit stores to keep your products stocked, displayed to plan and easy for shoppers to find.",
        tasks: [
          "Arrange shelves and displays to your planogram",
          "Check stock levels and flag shortages",
          "Put up offers, shelf-talkers and POS material",
          "Share store-wise photos and reports",
        ],
        idealFor: [
          "FMCG brands",
          "Supermarkets",
          "Pharmacy chains",
          "Modern trade",
          "General trade",
        ],
        cta: "Hire merchandisers",
        image: null,
      },
    },
    faqs: [
      {
        q: "How much do field staff and merchandisers cost in Mumbai?",
        a: "Field staff charges start from [₹ X] per person per day. The rate depends on the role, the number of locations, travel and the length of the project. Share your project details for an exact quote.",
      },
      {
        q: "How do I know the field work was actually done?",
        a: "Supervisors send daily reports with photos, timings and numbers from each location, so you can check the work without being on the ground.",
      },
      {
        q: "Can you run a project across many stores or locations at once?",
        a: "Yes. We run multi-location projects across Mumbai, Navi Mumbai and Thane, with supervisors managing teams in each area, as we did for Zeno Health's 40+ store launches.",
      },
      {
        q: "Can survey staff use our own app or forms?",
        a: "Yes. Staff can collect data on your app, a Google Form or paper forms, and we brief them on your questionnaire before they start.",
      },
    ],
  },

  "temporary-staffing": {
    seoTitle: "Temporary Staffing Agency in Mumbai | Deploymo",
    seoDescription:
      "Hire temporary staff in Mumbai for festive peaks, store launches, leave cover and urgent needs. Staff on the way in 30 minutes, 200+ staff in a single day.",
    eyebrow: "Temporary staffing",
    h1: "Temporary staffing agency in Mumbai",
    intro:
      "Need more hands for a few days, not a few years? Deploymo supplies temporary staff for festive rushes, store launches, leave cover, offices and urgent requirements across Mumbai, Navi Mumbai and Thane, from one person to hundreds in a day.",
    heroImage: null,
    projects: ["zomato-festive-season", "tata-mumbai-marathon-2026"],
    services: {
      "peak-season-leave-cover": {
        h2: "Peak-season and leave cover staff",
        text: "Extra staff for festive rushes, sale seasons and year-end peaks, and cover for your team's leave, so work doesn't slow down when you're short.",
        tasks: [
          "Handle festive and sale-season rushes",
          "Cover for staff on leave or holidays",
          "Pack, dispatch and process extra orders",
          "Support billing, counters and the shop floor",
        ],
        idealFor: [
          "Diwali & festive season",
          "Sale seasons",
          "Year-end peaks",
          "Leave cover",
        ],
        cta: "Book peak-season staff",
        image: null,
      },
      "urgent-staff-deployment": {
        h2: "Urgent staff deployment in Mumbai",
        text: "A no-show, an extra rush or a last-minute event? Call us and we can have staff on the way within 30 minutes anywhere in Mumbai, Navi Mumbai and Thane.",
        tasks: [
          "Replace no-shows on the day",
          "Add staff when footfall is higher than planned",
          "Staff last-minute events and launches",
          "Brief staff on the way so they start quickly",
        ],
        idealFor: [
          "Same-day needs",
          "Staff no-shows",
          "Last-minute events",
          "Sudden rushes",
        ],
        cta: "Call for urgent staff",
        image: null,
      },
      "bulk-manpower-large-events": {
        h2: "Bulk manpower for large events and projects",
        text: "Hundreds of staff in a single day, organised into teams with supervisors. For Zomato's festive season we deployed 200+ staff across sweet shops in one day.",
        tasks: [
          "Deploy large teams across many locations",
          "Organise staff into teams with supervisors",
          "Brief every team before deployment",
          "Track attendance and replace no-shows",
        ],
        idealFor: [
          "Festive campaigns",
          "Marathons",
          "Large exhibitions",
          "Multi-store projects",
        ],
        cta: "Plan bulk manpower",
        image: null,
      },
      "shop-floor-store-staff": {
        h2: "Shop-floor and retail store staff",
        text: "Temporary shop-floor staff for store launches, sale days and festive peaks, who help customers, manage stock and keep the store running.",
        tasks: [
          "Help customers find products and sizes",
          "Restock shelves and manage trial rooms",
          "Support billing counters and packing",
          "Keep the store tidy during busy hours",
        ],
        idealFor: [
          "Store launches",
          "Sale days",
          "Festive peaks",
          "Pop-up stores",
        ],
        cta: "Hire store staff",
        image: null,
      },
    },
    faqs: [
      {
        q: "How much does temporary staffing cost in Mumbai?",
        a: "Temporary staff charges start from [₹ X] per person per day. The rate depends on the role, hours, number of days and how many staff you need. Share your requirement for an exact quote.",
      },
      {
        q: "How quickly can you provide temporary staff?",
        a: "For urgent needs we can have staff on the way within 30 minutes in Mumbai, Navi Mumbai and Thane. For larger teams, a few days' notice helps us brief everyone properly.",
      },
      {
        q: "Can I hire temporary staff for just one day?",
        a: "Yes. You can hire staff for a single day, a week, a festive season or longer, without any long-term hiring.",
      },
      {
        q: "Do you provide temporary office staff as well?",
        a: "Yes. Along with event and retail staff, we provide telecallers, data entry staff, receptionists, admin assistants and helpdesk staff for short-term office needs.",
      },
    ],
  },
};
