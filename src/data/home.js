import { site } from "@/data/site";

// Homepage section content.
// Text in [brackets] is a placeholder the client must confirm before launch.

export const heroStats = [
  { value: "500+", label: "staff deployable in a single day", highlight: true },
  { value: "30 min", label: "guaranteed urgent deployment" },
  { value: "270+", label: "staff in one day for Zomato" },
  { value: "200+", label: "at the Tata Mumbai Marathon" },
  { value: `${site.yearsExperience} yrs`, label: "in event staffing" },
];

export const heroTicks = [
  "Well-groomed, briefed staff",
  "Google Meet briefing before every deployment",
  "One vendor for every role",
];

export const why = [
  {
    icon: "team",
    title: "500 staff in a single day",
    text: "Our own direct network, with no vendor chain in between. That's how we put 270+ people on the ground for Zomato in one day.",
  },
  {
    icon: "clock",
    title: "Urgent deployment in 30 minutes",
    text: "Short-staffed on-site? Our local network moves fast. On record, staff reached the venue 10 minutes after approval.",
  },
  {
    icon: "chat",
    title: "Multilingual staff",
    text: "Visitors from China at your expo stall? We send staff who speak their language and can interpret for your team.",
  },
  {
    icon: "video",
    title: "Briefed on Google Meet first",
    text: "Before deployment we walk the team through your brand, product and requirements, so they pitch it like your own people.",
  },
  {
    icon: "profile",
    title: "Groomed and event-ready",
    text: "Staff arrive well-groomed and properly briefed, ready to represent your brand from the first minute.",
  },
  {
    icon: "shield",
    title: "One vendor for every role",
    text: "Promoters, hostesses, anchors, volunteers and bouncers from a single team. Groomed, punctual and supervised on the day.",
  },
];

export const urgentSteps = [
  { time: "0 min", strong: "Call or WhatsApp", rest: "with the role, headcount and venue" },
  { time: "5 min", strong: "Approve the staff", rest: "we shortlist from our nearest pool" },
  { time: "30 min", strong: "Staff briefed", rest: "and ready to work", dark: true },
];

export const processSteps = [
  { n: "01", title: "Share your requirement", text: "Roles, headcount, dates and venue, by form, call or WhatsApp." },
  { n: "02", title: "Confirm your team", text: "We confirm roles, headcount, timings and venue, and lock in your deployment." },
  { n: "03", title: "Briefing on Google Meet", text: "We brief the team on your brand, product and dos and don'ts, with you on the call." },
  { n: "04", title: "Deployed and supervised", text: "Groomed staff arrive on time, with a supervisor and daily reporting." },
];

export const caseStudies = [
  {
    stat: "270+",
    title: "Zomato · festival manpower",
    text: "Extra staff for partner restaurants during the festival rush, all deployed in a single day.",
    image: null,
    imageAlt: "Deploymo staff deployed for Zomato during the festival rush in Mumbai",
  },
  {
    stat: "200+",
    title: "Tata Mumbai Marathon · volunteers",
    text: "Route and desk volunteers for one of India's biggest running events.",
    image: null,
    imageAlt: "Deploymo volunteers at the Tata Mumbai Marathon",
  },
  {
    stat: "[No.]",
    title: "[Client] · [expo / brand activation]",
    text: "[One line on what was delivered and the result.]",
    image: null,
    imageAlt: "",
  },
];

export const guides = [
  {
    href: "/blog/promoter-charges-per-day-mumbai",
    tag: "Pricing · 6 min read",
    title: "Promoter charges per day in Mumbai: 2027 rate guide",
    image: null,
    imageAlt: "Brand promoters at a mall activation in Mumbai",
  },
  {
    href: "/blog/expo-stall-staff-checklist",
    tag: "Expos · 8 min read",
    title: "Expo stall staffing checklist for Jio World Centre and NESCO",
    image: null,
    imageAlt: "Hostesses at an expo stall in Mumbai",
  },
  {
    href: "/blog/brand-promoter-vs-sampling-staff",
    tag: "Brand activation · 5 min read",
    title: "Brand promoter vs sampling staff: which does your campaign need?",
    image: null,
    imageAlt: "Sampling staff offering a product to shoppers",
  },
];
