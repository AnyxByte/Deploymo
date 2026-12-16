"use client";

import { useState } from "react";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { careerRoles } from "@/data/careers";
import { waHref } from "@/data/site";

const field =
  "min-h-11 w-full min-w-0 rounded-[10px] border border-[#d1d5db] bg-white px-3 text-base font-normal text-ink placeholder:text-[#9ca3af] focus:border-accent";
const label = "flex min-w-0 flex-1 flex-col gap-1.5 text-[13px] font-semibold";
const row = "flex flex-col gap-3 sm:flex-row";

export default function JoinForm() {
  const [roles, setRoles] = useState([]);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function toggle(title) {
    setRoles((r) =>
      r.includes(title) ? r.filter((x) => x !== title) : [...r, title],
    );
    setError("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (roles.length === 0) {
      setError("Pick at least one role.");
      return;
    }
    const d = Object.fromEntries(new FormData(e.currentTarget).entries());
    const msg =
      `Hi Deploymo, I want to work as event staff.\n` +
      `Name: ${d.name}\nAge: ${d.age}\nArea: ${d.area}\n` +
      `Roles: ${roles.join(", ")}\nLanguages: ${d.languages}\n` +
      `Experience: ${d.experience}\nAvailable: ${d.availability}`;

    if (typeof window.gtag === "function") {
      window.gtag("event", "staff_application", { roles: roles.join(", ") });
    }
    window.open(waHref(msg), "_blank", "noopener");
    setSent(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-labelledby="apply-form-title"
      className="flex min-w-0 flex-col gap-4 rounded-[18px] bg-white p-[22px] text-ink shadow-[0_24px_60px_rgba(0,0,0,0.12)] ring-1 ring-line sm:p-8"
    >
      <div>
        <h3
          id="apply-form-title"
          className="mb-1 font-display text-[22px] font-bold leading-tight"
        >
          Apply to join
        </h3>
        <p className="text-sm text-muted">
          Takes 1 minute. Your details are sent to us on WhatsApp.
        </p>
      </div>

      <div className={row}>
        <label className={label}>
          Full name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className={`${label} sm:max-w-[120px]`}>
          Age
          <input
            name="age"
            type="number"
            required
            min={18}
            max={70}
            inputMode="numeric"
            placeholder="18+"
            className={field}
          />
        </label>
      </div>

      <div className={row}>
        <label className={label}>
          Area you live in
          <input
            name="area"
            required
            placeholder="e.g. Andheri East"
            className={field}
          />
        </label>
        <label className={label}>
          Languages you speak
          <input
            name="languages"
            required
            placeholder="e.g. Hindi, English, Marathi"
            className={field}
          />
        </label>
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1.5 text-[13px] font-semibold">
          Roles you want (pick one or more)
        </legend>
        <div className="flex flex-wrap gap-2">
          {careerRoles.map((r) => {
            const on = roles.includes(r.title);
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => toggle(r.title)}
                aria-pressed={on}
                className={`min-h-10 rounded-full border px-3.5 text-sm font-medium transition-colors ${
                  on
                    ? "border-accent bg-accent text-white"
                    : "border-[#d1d5db] bg-white text-ink hover:border-accent"
                }`}
              >
                {on && <span aria-hidden="true">✓ </span>}
                {r.title}
              </button>
            );
          })}
        </div>
        {error && (
          <p role="alert" className="text-sm font-semibold text-[#b91c1c]">
            {error}
          </p>
        )}
      </fieldset>

      <div className={row}>
        <label className={label}>
          Event experience
          <select name="experience" required defaultValue="" className={field}>
            <option value="" disabled>
              Select
            </option>
            <option>Fresher, no experience</option>
            <option>Less than 1 year</option>
            <option>1 to 3 years</option>
            <option>More than 3 years</option>
          </select>
        </label>
        <label className={label}>
          When can you work?
          <select
            name="availability"
            required
            defaultValue=""
            className={field}
          >
            <option value="" disabled>
              Select
            </option>
            <option>Weekends only</option>
            <option>Weekdays only</option>
            <option>Any day</option>
          </select>
        </label>
      </div>

      <button
        type="submit"
        className={buttonClasses({ size: "block", className: "mt-1" })}
      >
        Send application on WhatsApp
      </button>

      {sent ? (
        <p role="status" className="text-center text-sm text-muted">
          WhatsApp opened with your details. Press send there, and we&apos;ll
          get in touch.
        </p>
      ) : (
        <p className="text-center text-xs leading-relaxed text-muted">
          Don&apos;t send ID documents now. We&apos;ll ask for them during
          verification. See our{" "}
          <Link href="/privacy" className="underline">
            Privacy Policy
          </Link>
          .
        </p>
      )}
    </form>
  );
}
