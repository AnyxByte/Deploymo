import Image from "next/image";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { popularServices, serviceHref } from "@/data/serviceCategories";
import CategoryIcon from "./CategoryIcon";

// One service category: photo or icon, name, one-line description,
// "View services" button and (unless `compact`) 3–4 service links underneath.
export default function CategoryCard({
  category,
  headingLevel = "h2",
  compact = false,
}) {
  const Heading = headingLevel;
  const { title, text, href, icon, image, services } = category;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-[0_12px_32px_rgba(11,15,25,0.08)]">
      {image && (
        <div className="relative aspect-[16/9] bg-line">
          {/* next/image serves a resized, compressed AVIF/WebP copy */}
          <Image
            src={image}
            alt={`${title} at an event in Mumbai`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 330px"
            quality={70}
            className="object-cover"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col gap-3 p-6">
        {!image && (
          <span className="mb-1 grid size-12 place-items-center rounded-xl bg-accent-bg text-accent">
            <CategoryIcon name={icon} />
          </span>
        )}
        <Heading className="font-display text-[21px] font-bold leading-snug text-ink">
          {title}
        </Heading>
        <p className="-mt-1.5 text-[13px] font-semibold text-accent">
          {services.length} services
        </p>
        <p className="text-[15px] leading-relaxed text-muted">{text}</p>

        <Link
          href={href}
          className={buttonClasses({
            variant: "dark",
            className: "mt-auto self-start",
          })}
          aria-label={`View ${title.toLowerCase()} services`}
        >
          View services <span aria-hidden="true">→</span>
        </Link>
      </div>

      {!compact && (
        <div className="border-t border-line bg-grey px-6 py-5">
          <p className="mb-2.5 text-[12px] font-bold uppercase tracking-[0.08em] text-muted">
            Popular services
          </p>
          <ul className="flex flex-col gap-1.5">
            {popularServices(category).map((s) => (
              <li key={s.id}>
                <Link
                  href={serviceHref(category, s)}
                  className="text-[15px] font-medium text-ink underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}
