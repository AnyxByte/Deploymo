"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Phone/tablet menu. Closes when a link is tapped, when you tap outside it,
// on Escape, and whenever the page changes.
export default function MobileMenu({ items, linkClass }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const pathname = usePathname();

  // Close after navigating to another page
  useEffect(() => setOpen(false), [pathname]);

  // Close on outside tap or Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  const all = [{ label: "Home", href: "/" }, ...items];

  return (
    <details
      ref={ref}
      open={open}
      onToggle={(e) => setOpen(e.currentTarget.open)}
      className="relative lg:hidden"
    >
      <summary
        aria-label={open ? "Close menu" : "Open menu"}
        className="flex min-h-11 cursor-pointer list-none items-center rounded-[10px] border border-[#3a4352] px-3.5 font-semibold text-white"
      >
        {open ? "Close" : "Menu"}
      </summary>
      <ul className="absolute right-0 top-[52px] max-h-[calc(100dvh-140px)] w-[260px] overflow-y-auto rounded-xl border border-line-dark bg-ink-2 p-2 shadow-xl">
        {all.map((l) => {
          const current = l.href === pathname;
          return (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={close}
                aria-current={current ? "page" : undefined}
                className={`${linkClass} block rounded-lg p-3 ${current ? "bg-ink-3 text-white" : ""}`}
              >
                {l.label}
              </Link>
              {l.children && (
                <ul className="mb-1 ml-3 border-l border-line-dark pl-2">
                  {l.children.map((c) => (
                    <li key={c.href}>
                      <Link
                        href={c.href}
                        onClick={close}
                        aria-current={c.href === pathname ? "page" : undefined}
                        className={`block px-3 py-2 text-sm no-underline hover:text-white ${c.href === pathname ? "font-semibold text-white" : "text-muted-lighter"}`}
                      >
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </details>
  );
}
