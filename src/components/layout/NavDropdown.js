"use client";

import { useState } from "react";
import Link from "next/link";

// Desktop dropdown (Services). Opens on hover or keyboard focus, and closes
// as soon as a link is clicked, even while the mouse is still over it.
export default function NavDropdown({ item, linkClass }) {
  const [closed, setClosed] = useState(false);

  function close() {
    setClosed(true);
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  }

  const open = closed
    ? "invisible opacity-0"
    : "group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100";

  return (
    <li
      className="group relative"
      onMouseLeave={() => setClosed(false)}
      onFocus={() => setClosed(false)}
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <Link href={item.href} onClick={close} className={`${linkClass} inline-flex items-center gap-1 py-2`}>
        {item.label}
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          aria-hidden="true"
          className={`transition-transform ${closed ? "" : "group-hover:rotate-180 group-focus-within:rotate-180"}`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </Link>
      <div className={`invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition-opacity ${open}`}>
        <ul className="w-[280px] rounded-xl border border-line-dark bg-ink-2 p-2 shadow-2xl">
          {item.children.map((c) => (
            <li key={c.href}>
              <Link
                href={c.href}
                onClick={close}
                className="block rounded-lg px-3.5 py-2.5 text-[15px] text-muted-light no-underline hover:bg-ink-3 hover:text-white"
              >
                {c.label}
              </Link>
            </li>
          ))}
          <li className="mt-1 border-t border-line-dark pt-1">
            <Link
              href={item.href}
              onClick={close}
              className="block rounded-lg px-3.5 py-2.5 text-[15px] font-semibold text-accent-pale no-underline hover:bg-ink-3 hover:text-white"
            >
              All services →
            </Link>
          </li>
        </ul>
      </div>
    </li>
  );
}
