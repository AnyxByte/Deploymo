"use client";

import { useMemo, useState } from "react";
import FaqList from "@/components/ui/FaqList";

// Search box + topic links + grouped questions. Everything is in the HTML on
// first load (good for Google); the search only hides what doesn't match.
export default function FaqBrowser({ groups }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    if (!q) return groups;
    return groups
      .map((g) => ({ ...g, faqs: g.faqs.filter((f) => `${f.q} ${f.a}`.toLowerCase().includes(q)) }))
      .filter((g) => g.faqs.length > 0);
  }, [groups, q]);

  const count = filtered.reduce((n, g) => n + g.faqs.length, 0);

  return (
    <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-14">
      {/* Topics: list on mobile, sticky sidebar on desktop */}
      <nav aria-label="FAQ topics" className="lg:sticky lg:top-24 lg:self-start">
        <p className="mb-3 text-[13px] font-bold uppercase tracking-[0.1em] text-muted">Topics</p>
        <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1 lg:border-l-2 lg:border-line">
          {groups.map((g) => (
            <li key={g.id}>
              <a
                href={`#${g.id}`}
                className="inline-flex rounded-full border border-line px-3.5 py-1.5 text-[15px] text-muted no-underline hover:border-accent hover:text-ink lg:-ml-0.5 lg:rounded-none lg:border-0 lg:border-l-2 lg:border-transparent lg:py-1 lg:pl-4 lg:hover:border-accent"
              >
                {g.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex min-w-0 flex-col gap-12">
        <div>
          <label htmlFor="faq-search" className="sr-only">Search questions</label>
          <div className="relative">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search, e.g. price, urgent, uniform"
              className="h-14 w-full rounded-xl border border-line bg-white pl-12 pr-4 text-[16px] text-ink outline-none placeholder:text-muted-lighter focus:border-accent focus:ring-2 focus:ring-accent-line"
            />
          </div>
          {q && (
            <p className="mt-3 text-sm text-muted" aria-live="polite">
              {count} {count === 1 ? "question" : "questions"} found
            </p>
          )}
        </div>

        {filtered.map((g) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-28">
            <h2 id={`${g.id}-title`} className="mb-5 font-display text-[clamp(24px,3vw,30px)] font-bold text-ink">
              {g.title}
            </h2>
            <FaqList items={g.faqs} />
          </section>
        ))}

        {q && count === 0 && (
          <div className="rounded-2xl border border-line p-8 text-center">
            <p className="mb-2 font-display text-xl font-bold text-ink">No answer for &ldquo;{query}&rdquo; yet</p>
            <p className="text-muted">
              Ask us directly: <a href="#quote" className="font-semibold text-accent underline">send your question</a> and we&apos;ll reply.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
