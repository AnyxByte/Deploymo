"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { buttonClasses } from "@/components/ui/Button";
import { serviceCategories } from "@/data/serviceCategories";
import { site, telHref, waHref } from "@/data/site";

// "2026-12-24" → "24 Dec 2026"
function formatDate(value) {
  if (!value) return "";
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// Number of event days, counting both the start and end day
function countDays(start, end) {
  return Math.round((new Date(end) - new Date(start)) / 86400000) + 1;
}

const field =
  "min-h-10 w-full min-w-0 rounded-[10px] border border-[#d1d5db] bg-white px-3 text-base font-normal text-ink placeholder:text-[#9ca3af] focus:border-accent sm:min-h-11";
const label =
  "flex min-w-0 flex-1 flex-col gap-1 text-[13px] font-semibold sm:gap-1.5";
const row = "flex flex-row gap-3";

// Works without a backend: opens WhatsApp with the brief filled in.
// To also store leads, POST `data` to your API in handleSubmit first.
const OTHER = "other";
const NOT_SURE = "Not sure / several roles";

export default function QuoteForm() {
  const pathname = usePathname();
  // On a category page (/services/promotional-staff) that category is pre-selected
  const pageCategory =
    serviceCategories.find((c) => pathname === c.href)?.slug ?? "";

  const [sent, setSent] = useState(false);
  const [category, setCategory] = useState(pageCategory);
  const [service, setService] = useState("");
  const selected = serviceCategories.find((c) => c.slug === category);

  useEffect(() => {
    setCategory(pageCategory);
    setService("");
  }, [pageCategory]);
  const [today, setToday] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // "Today" is set in the browser (not on the server) so past dates can't be picked
  useEffect(() => {
    const now = new Date();
    setToday(
      new Date(now.getTime() - now.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 10),
    );
  }, []);

  function handleStartChange(e) {
    const value = e.target.value;
    setStartDate(value);
    if (!endDate || endDate < value) setEndDate(value); // end can't be before start
  }

  function handleSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const days = countDays(data.startDate, data.endDate);
    const dates =
      data.startDate === data.endDate
        ? `${formatDate(data.startDate)} (1 day)`
        : `${formatDate(data.startDate)} to ${formatDate(data.endDate)} (${days} days)`;

    const staff = selected
      ? `Category: ${selected.title}\nRole: ${data.service}`
      : `Staff needed: ${data.otherRole}`;

    const msg =
      `Hi Deploymo, I need event staff.\n` +
      `${staff}\nHow many: ${data.count}\nDates: ${dates}\n` +
      `Venue: ${data.venue}\nName: ${data.name}\nPhone: ${data.phone}`;

    if (typeof window.gtag === "function") {
      window.gtag("event", "generate_lead", {
        method: "quote_form",
        category: selected?.title ?? "Other",
        role: data.service ?? data.otherRole,
        event_days: days,
      });
    }
    window.open(waHref(msg), "_blank", "noopener");
    setSent(true);
  }

  return (
    <form
      id="quote"
      onSubmit={handleSubmit}
      aria-labelledby="quote-title"
      className="flex min-w-0 max-w-[540px] flex-[1_1_440px] scroll-mt-28 flex-col gap-3 rounded-[18px] bg-white p-4 text-ink shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:gap-4 sm:p-8"
    >
      <div>
        <h2
          id="quote-title"
          className="mb-1 font-display text-[19px] font-bold leading-tight sm:text-[22px]"
        >
          Request event staff
        </h2>
        <p className="hidden text-sm text-muted sm:block">
          Tell us what you need and we&apos;ll send you a quote.
        </p>
      </div>

      {/* Step 1: category, step 2: the service inside it */}
      <label className={label}>
        Type of staff
        <select
          name="category"
          required
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setService("");
          }}
          className={field}
        >
          <option value="" disabled>
            Select a category
          </option>
          {serviceCategories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.title}
            </option>
          ))}
          <option value={OTHER}>Other / not sure</option>
        </select>
      </label>

      <div className={row}>
        {category === OTHER ? (
          <label className={label}>
            What staff do you need?
            <input
              name="otherRole"
              type="text"
              required
              placeholder="e.g. 10 hostesses and 4 bouncers"
              className={field}
            />
          </label>
        ) : (
          <label className={label}>
            Role
            <select
              name="service"
              required
              disabled={!selected}
              value={service}
              onChange={(e) => setService(e.target.value)}
              className={`${field} disabled:cursor-not-allowed disabled:bg-grey disabled:text-muted-lighter`}
            >
              <option value="" disabled>
                {selected ? "Select a role" : "Pick a category first"}
              </option>
              {selected?.services.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
              {selected && <option value={NOT_SURE}>{NOT_SURE}</option>}
            </select>
          </label>
        )}
        <label className={`${label} max-w-[96px] sm:max-w-[140px]`}>
          How many
          <input
            name="count"
            type="number"
            min="1"
            inputMode="numeric"
            placeholder="e.g. 40"
            required
            className={field}
          />
        </label>
      </div>

      <div className={row}>
        <label className={label}>
          Start date
          <input
            name="startDate"
            type="date"
            required
            min={today || undefined}
            value={startDate}
            onChange={handleStartChange}
            className={field}
          />
        </label>
        <label className={label}>
          End date
          <input
            name="endDate"
            type="date"
            required
            min={startDate || today || undefined}
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className={field}
          />
        </label>
      </div>

      <label className={label}>
        Venue / area
        <input
          name="venue"
          type="text"
          placeholder="e.g. Jio World Centre, BKC"
          required
          className={field}
        />
      </label>

      <div className={row}>
        <label className={label}>
          Your name
          <input
            name="name"
            type="text"
            autoComplete="name"
            required
            className={field}
          />
        </label>
        <label className={label}>
          Phone number
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91"
            required
            className={field}
          />
        </label>
      </div>

      <button type="submit" className={buttonClasses({ size: "block" })}>
        Get my quote
      </button>

      <p
        role="status"
        className={`${sent ? "block" : "hidden sm:block"} text-center text-sm text-muted`}
      >
        {sent ? (
          "Opening WhatsApp with your brief…"
        ) : (
          <>
            Event starting now?{" "}
            <a
              href={telHref}
              className="text-accent underline hover:text-accent-dark"
            >
              Call {site.phoneDisplay}
            </a>
          </>
        )}
      </p>
    </form>
  );
}
