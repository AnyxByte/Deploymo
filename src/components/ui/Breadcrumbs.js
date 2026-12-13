import Link from "next/link";
import Container from "./Container";

// items: [{ label: "Home", href: "/" }, { label: "Contact" }]
// The last item is the current page. Pair with breadcrumbSchema() for Google.
export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-ink-3 bg-ink">
      <Container as="ol" className="flex flex-wrap gap-2 py-3 text-sm text-muted-lighter">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.label} className="flex gap-2">
              {i > 0 && <span aria-hidden="true" className="text-muted">/</span>}
              {last ? (
                <span aria-current="page" className="font-semibold text-white">{item.label}</span>
              ) : (
                <Link href={item.href} className="text-muted-light no-underline hover:text-white">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </Container>
    </nav>
  );
}
