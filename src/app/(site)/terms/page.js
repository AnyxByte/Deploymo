import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import LegalPage from "@/components/legal/LegalPage";
import { pageMetadata } from "@/seo/metadata";
import {
  graph,
  organizationSchema,
  websiteSchema,
  webPageSchema,
  breadcrumbSchema,
} from "@/seo/schema";
import { site } from "@/data/site";

// Fill in every [placeholder] with Deploymo's real policy, and have a lawyer
// review before launch. A signed quote or agreement always overrides these terms.
const title = "Terms of Service | Deploymo";
const description =
  "Terms for booking event staff with Deploymo: quotes, confirmation, payment, cancellations, client responsibilities and use of the deploymo.com website.";
const updated = { iso: "2026-12-14", label: "14 December 2026" };

export const metadata = pageMetadata({ title, description, path: "/terms" });

const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;

const sections = [
  {
    id: "about",
    title: "About these terms",
    content: (
      <>
        <p>
          These terms apply when you use {site.url.replace("https://", "")} or
          book event staff from {site.legalName}.
        </p>
        <p>
          If a written quote, purchase order or agreement signed by both of us
          says something different, that document wins for that booking.
        </p>
      </>
    ),
  },
  {
    id: "services",
    title: "Our services",
    content: (
      <p>
        We supply temporary event staff such as brand promoters, hostesses,
        anchors, volunteers, multilingual staff and bouncers for events,
        exhibitions, brand activations and private functions in Mumbai, Navi
        Mumbai, Thane and other locations we agree to. Staff we deploy are
        engaged by Deploymo and are not your employees.
      </p>
    ),
  },
  {
    id: "quotes-bookings",
    title: "Quotes and bookings",
    content: (
      <ul>
        <li>
          Quotes are based on the brief you give us: roles, number of staff,
          dates, hours, venue and any special requirements.
        </li>
        <li>Quotes are valid for 7 days unless they say otherwise.</li>
        <li>
          A booking is confirmed only when we confirm it in writing (email or
          WhatsApp) and receive the advance payment of 30% of the quoted amount.
        </li>
        <li>
          If the brief changes after confirmation, such as more staff, longer
          hours or a new venue, the price may change. We will tell you before
          applying it.
        </li>
        <li>
          Urgent bookings, including same-day staff, depend on availability and
          may cost more.
        </li>
      </ul>
    ),
  },
  {
    id: "payment",
    title: "Prices and payment",
    content: (
      <ul>
        <li>
          Prices are in Indian rupees and exclude GST, which is added at the
          applicable rate.
        </li>
        <li>
          The balance is due within 5 days of the invoice date, unless the quote
          says otherwise.
        </li>
        <li>
          Staff working beyond the agreed hours are charged at the overtime rate
          in the quote, or [₹ X] per staff per extra hour if none is stated.
        </li>
        <li>
          Travel, stay and food outside the agreed location or hours are charged
          at actual cost, if agreed in advance.
        </li>
        <li>
          We may charge interest of [X]% per month on overdue amounts and pause
          future bookings until they are paid.
        </li>
      </ul>
    ),
  },
  {
    id: "cancellations",
    title: "Cancellations and changes",
    content: (
      <>
        <p>If you cancel a confirmed booking, these charges apply:</p>
        <ul>
          <li>
            More than [7] days before the event: [advance refunded / X% of the
            booking value].
          </li>
          <li>
            Between [7] days and [48] hours before: [X]% of the booking value.
          </li>
          <li>
            Less than [48] hours before, or a no-show by you: [100]% of the
            booking value.
          </li>
        </ul>
        <p>
          If an event is shortened or postponed after staff have reported, the
          full day&apos;s charges for those staff still apply.
        </p>
      </>
    ),
  },
  {
    id: "client-responsibilities",
    title: "Your responsibilities",
    content: (
      <>
        <p>When our staff work at your event, you agree to:</p>
        <ul>
          <li>
            Give an accurate brief, including timings, dress code, venue access
            and the on-site contact person.
          </li>
          <li>
            Provide a safe workplace, drinking water, toilet access and
            reasonable breaks, plus meals for shifts longer than [8] hours.
          </li>
          <li>
            Treat our staff with respect. We do not tolerate harassment of any
            kind and may withdraw staff immediately if it happens, with full
            charges still due.
          </li>
          <li>
            Not ask staff to do anything unlawful, unsafe or outside the agreed
            role.
          </li>
          <li>
            Sign or confirm attendance sheets at the end of each shift. These
            are used for billing.
          </li>
          <li>
            Tell us about any complaint about a staff member during the event,
            so we can fix it on the spot.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "our-responsibilities",
    title: "Our responsibilities",
    content: (
      <ul>
        <li>
          We brief and groom staff for your event and make sure they report on
          time and in the agreed dress code.
        </li>
        <li>
          If a staff member does not report or is unsuitable, we will try to
          send a replacement as quickly as possible. If we cannot, you are not
          charged for that staff member.
        </li>
        <li>We are responsible for paying our staff.</li>
      </ul>
    ),
  },
  {
    id: "non-solicitation",
    title: "Hiring our staff directly",
    content: (
      <p>
        During a booking and for [6] months after it ends, you agree not to hire
        or book, directly or through another agency, any staff member we
        introduced to you without our written consent. If you do, a placement
        fee of [₹ X / X% of their annual pay] per person applies.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Liability",
    content: (
      <>
        <p>
          Our total liability for any booking is limited to the amount you paid
          us for that booking. We are not liable for indirect losses such as
          lost sales, lost profit or damage to reputation.
        </p>
        <p>
          You are responsible for your products, cash, stock and equipment at
          the event. We are not liable for their loss or damage unless it was
          caused by the deliberate wrongdoing of our staff and reported during
          the event.
        </p>
        <p>
          Nothing in these terms limits liability that cannot be limited by law.
        </p>
      </>
    ),
  },
  {
    id: "force-majeure",
    title: "Events outside our control",
    content: (
      <p>
        Neither of us is liable for failing to perform because of events beyond
        reasonable control, such as extreme weather, floods, strikes, transport
        shutdowns, government orders or epidemics. In such cases we will work
        with you to reschedule, and amounts already paid will be adjusted
        against the new date.
      </p>
    ),
  },
  {
    id: "website",
    title: "Using our website",
    content: (
      <>
        <ul>
          <li>
            Information on this website is for general guidance and may change.
            A written quote is the only binding statement of price.
          </li>
          <li>
            Do not misuse the website, for example by trying to break its
            security, sending spam through it or copying it in bulk.
          </li>
          <li>
            Text, design and photos on this website belong to Deploymo or are
            used with permission. Client names and logos belong to their owners
            and are shown only to describe work we have done.
          </li>
          <li>
            Links to other websites are for convenience. We are not responsible
            for their content.
          </li>
        </ul>
        <p>
          How we handle personal data is explained in our{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </>
    ),
  },
  {
    id: "law",
    title: "Governing law and disputes",
    content: (
      <p>
        These terms are governed by the laws of India. We will first try to
        resolve any dispute by talking to you. If that does not work, the courts
        in Mumbai, Maharashtra will have exclusive jurisdiction.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    content: (
      <p>
        We may update these terms from time to time. The version on this page on
        the date you confirm a booking applies to that booking. For questions,
        email {mail}.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={graph(
          organizationSchema(),
          websiteSchema(),
          {
            ...webPageSchema({ path: "/terms", name: title, description }),
            dateModified: updated.iso,
          },
          breadcrumbSchema([
            ["Home", "/"],
            ["Terms of Service", "/terms"],
          ]),
        )}
      />
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Terms of Service" }]}
      />
      <LegalPage
        eyebrow="Legal"
        title="Terms of Service"
        intro="The terms for booking event staff from Deploymo and for using our website. Please read them before confirming a booking."
        updated={updated}
        sections={sections}
        otherPage={{ label: "Privacy Policy", href: "/privacy" }}
      />
    </>
  );
}
