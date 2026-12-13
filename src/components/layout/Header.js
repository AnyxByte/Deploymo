import Link from "next/link";
import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Logo from "./Logo";
import { mainNav } from "@/data/navigation";
import { waHref } from "@/data/site";

const navLink = "text-[15px] font-medium text-muted-light no-underline hover:text-white";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink-3 bg-ink">
      <Container className="flex items-center justify-between gap-2.5 py-3 sm:py-4 lg:gap-8">
        <Logo />

        {/* Plain links in the HTML, so crawlers follow them */}
        <nav aria-label="Main" className="order-3 lg:order-none">
          <ul className="hidden gap-[26px] lg:flex">
            {mainNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={navLink}>{l.label}</Link>
              </li>
            ))}
          </ul>

          {/* Phones/tablets: a <details> menu that works with no JavaScript */}
          <details className="relative lg:hidden">
            <summary
              aria-label="Open menu"
              className="flex min-h-11 cursor-pointer list-none items-center rounded-[10px] border border-[#3a4352] px-3.5 font-semibold text-white"
            >
              Menu
            </summary>
            <ul className="absolute right-0 top-[52px] min-w-[200px] rounded-xl border border-line-dark bg-ink-2 p-2 shadow-xl">
              {mainNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={`${navLink} block p-3`}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </details>
        </nav>

        <div className="order-2 ml-auto flex gap-2.5 lg:order-none lg:ml-0">
          <span className="hidden lg:inline-flex">
            <ButtonLink href={waHref("Hi Deploymo, I need event staff.")} variant="ghost">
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
