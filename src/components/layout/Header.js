import Link from "next/link";
import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Logo from "./Logo";
import { mainNav } from "@/data/navigation";
import { waHref } from "@/data/site";

const navLink =
  "text-[15px] font-medium text-muted-light no-underline hover:text-white";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink-3 bg-ink">
      <Container className="flex items-center justify-between gap-2.5 py-3 sm:py-4 lg:gap-8">
        <Logo />

        {/* Plain links in the HTML, so crawlers follow them */}
        <nav aria-label="Main" className="order-3 lg:order-none">
          <ul className="hidden items-center gap-[26px] lg:flex">
            {mainNav.map((l) =>
              l.children ? (
                // Dropdown: opens on hover and on keyboard focus, no JavaScript
                <li key={l.href} className="group relative">
                  <Link
                    href={l.href}
                    className={`${navLink} inline-flex items-center gap-1 py-2`}
                  >
                    {l.label}
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      aria-hidden="true"
                      className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </Link>
                  <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="w-[280px] rounded-xl border border-line-dark bg-ink-2 p-2 shadow-2xl">
                      {l.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            className="block rounded-lg px-3.5 py-2.5 text-[15px] text-muted-light no-underline hover:bg-ink-3 hover:text-white"
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                      <li className="mt-1 border-t border-line-dark pt-1">
                        <Link
                          href={l.href}
                          className="block rounded-lg px-3.5 py-2.5 text-[15px] font-semibold text-accent-pale no-underline hover:bg-ink-3 hover:text-white"
                        >
                          All services →
                        </Link>
                      </li>
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={l.href}>
                  <Link href={l.href} className={navLink}>
                    {l.label}
                  </Link>
                </li>
              ),
            )}
          </ul>

          {/* Phones/tablets: a <details> menu that works with no JavaScript */}
          <details className="relative lg:hidden">
            <summary
              aria-label="Open menu"
              className="flex min-h-11 cursor-pointer list-none items-center rounded-[10px] border border-[#3a4352] px-3.5 font-semibold text-white"
            >
              Menu
            </summary>
            <ul className="absolute right-0 top-[52px] max-h-[calc(100dvh-140px)] w-[260px] overflow-y-auto rounded-xl border border-line-dark bg-ink-2 p-2 shadow-xl">
              {mainNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={`${navLink} block p-3`}>
                    {l.label}
                  </Link>
                  {l.children && (
                    <ul className="mb-1 ml-3 border-l border-line-dark pl-2">
                      {l.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            className="block px-3 py-2 text-sm text-muted-lighter no-underline hover:text-white"
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </details>
        </nav>

        <div className="order-2 ml-auto flex gap-2.5 lg:order-none lg:ml-0">
          <span className="hidden lg:inline-flex">
            <ButtonLink
              href={waHref("Hi Deploymo, I need event staff.")}
              variant="ghost"
            >
              <Icon name="whatsapp" size={18} /> WhatsApp
            </ButtonLink>
          </span>
          <ButtonLink href="#quote" size="sm">
            Get a quote
          </ButtonLink>
        </div>
      </Container>
    </header>
  );
}
