import Link from "next/link";
import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Logo from "./Logo";
import NavDropdown from "./NavDropdown";
import MobileMenu from "./MobileMenu";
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
                <NavDropdown key={l.href} item={l} linkClass={navLink} />
              ) : (
                <li key={l.href}>
                  <Link href={l.href} className={navLink}>
                    {l.label}
                  </Link>
                </li>
              ),
            )}
          </ul>

          {/* Phones/tablets */}
          <MobileMenu items={mainNav} linkClass={navLink} />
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
