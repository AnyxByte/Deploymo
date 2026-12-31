import { serviceCategories } from "./serviceCategories";

export const mainNav = [
  {
    label: "Services",
    href: "/services",
    children: serviceCategories.map((c) => ({ label: c.title, href: c.href })),
  },
  { label: "Locations", href: "/locations" },
  { label: "Our work", href: "/our-work" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Our work", href: "/our-work" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  // { label: "Work with us (staff)", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];
