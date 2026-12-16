import { homeFaqs, contactFaqs, aboutFaqs } from "./faqs";
import { servicesFaqs } from "./serviceCategories";

const find = (list, start) => {
  const f = list.find((x) => x.q.startsWith(start));
  if (!f) throw new Error(`FAQ not found: "${start}"`);
  return f;
};

export const faqGroups = [
  {
    id: "booking",
    title: "Booking and quotes",
    faqs: [
      find(contactFaqs, "What details should I share"),
      find(homeFaqs, "How fast can you deploy"),
      find(contactFaqs, "How do I book event staff urgently"),
      {
        q: "How early should I book event staff?",
        a: "For most events, 3 days ahead gives us time to shortlist, brief and confirm your team. Book earlier for large events, weekends and the wedding and festive seasons. For last-minute needs, call us.",
      },
      find(homeFaqs, "Can you provide staff for multi-day"),
      find(servicesFaqs, "Can I book different types of staff"),
    ],
  },
  {
    id: "pricing",
    title: "Pricing and payment",
    faqs: [
      find(homeFaqs, "What are event staff charges"),
      {
        q: "Is GST included in your rates?",
        a: "No. Our rates exclude GST, which is added to the invoice at the applicable rate.",
      },
      {
        q: "Do you take an advance to confirm a booking?",
        a: "Yes. A booking is confirmed once we confirm it in writing and receive an advance of [X]% of the quoted amount. The balance is due within [X] days of the invoice.",
      },
      {
        q: "What happens if I cancel or change my booking?",
        a: "Changes such as more staff or longer hours are re-quoted before we apply them. Cancellation charges depend on how close to the event you cancel. See our Terms of Service for the full policy.",
      },
    ],
  },
  {
    id: "staff",
    title: "Our staff",
    faqs: [
      find(homeFaqs, "Are your staff briefed"),
      find(homeFaqs, "How many staff can you provide"),
      find(homeFaqs, "Do you provide staff who speak foreign"),
      {
        q: "What will the staff wear?",
        a: "Whatever suits your event: your brand T-shirts or uniforms, formal western wear, or traditional Indian attire. Tell us the dress code in your brief.",
      },
      {
        q: "What if a staff member doesn't turn up?",
        a: "We send a replacement as quickly as possible. If we can't replace someone, you are not charged for that staff member.",
      },
    ],
  },
  {
    id: "services",
    title: "Services and areas",
    faqs: [
      find(servicesFaqs, "What kind of event staff"),
      find(contactFaqs, "Which areas do you provide"),
      {
        q: "Do you provide staff for offices and stores, not just events?",
        a: "Yes. Along with event staff we provide temporary retail and store staff, telecallers, data entry staff, receptionists and admin assistants for short-term needs.",
      },
    ],
  },
  {
    id: "about",
    title: "About Deploymo",
    faqs: [
      find(aboutFaqs, "What does Deploymo do"),
      find(aboutFaqs, "Where is Deploymo based"),
      find(aboutFaqs, "Which brands has Deploymo"),
      find(aboutFaqs, "How is Deploymo different"),
    ],
  },
  {
    id: "work-with-us",
    title: "Working as event staff",
    faqs: [
      find(contactFaqs, "I want to work as event staff"),
      {
        q: "What is the minimum age to work as event staff?",
        a: "You must be at least 18 years old to work with Deploymo.",
      },
      {
        q: "How and when do event staff get paid?",
        a: "Staff are paid by Deploymo to their bank account or UPI [within X days] after the event.",
      },
    ],
  },
];

export const allFaqs = faqGroups.flatMap((g) => g.faqs);
