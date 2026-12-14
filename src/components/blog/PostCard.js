import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/image";
import { cn } from "@/lib/cn";
import { formatDate, readingMinutes } from "./utils";

// One post in a grid. `featured` makes it wide, with a bigger title.
export default function PostCard({ post, featured = false, headingLevel = "h2" }) {
  const Heading = headingLevel;
  const href = `/blog/${post.slug}`;
  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-[0_12px_32px_rgba(11,15,25,0.08)]",
        featured && "md:col-span-2 md:flex-row lg:col-span-3",
      )}
    >
      <div className={cn("relative aspect-video w-full overflow-hidden bg-line", featured && "md:aspect-auto md:w-3/5")}>
        {post.mainImage?.asset && (
          <Image
            src={urlFor(post.mainImage).width(featured ? 1200 : 800).height(featured ? 760 : 450).fit("crop").url()}
            alt={post.mainImage.alt || ""}
            fill
            sizes={featured ? "(max-width: 768px) 100vw, 760px" : "(max-width: 768px) 100vw, 400px"}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
      </div>
      <div className={cn("flex flex-1 flex-col gap-3 p-6", featured && "md:justify-center md:p-10")}>
        <p className="text-[13px] font-semibold text-accent">
          {post.category?.title}
          <span className="font-normal text-muted"> · {readingMinutes(post.characters)} min read</span>
        </p>
        <Heading
          className={cn(
            "font-display font-bold leading-snug text-ink",
            featured ? "text-[clamp(24px,2.8vw,34px)]" : "text-xl",
          )}
        >
          {/* The link covers the whole card */}
          <Link href={href} className="text-ink no-underline after:absolute after:inset-0 group-hover:text-accent">
            {post.title}
          </Link>
        </Heading>
        <p className={cn("leading-relaxed text-muted", featured ? "text-[17px]" : "line-clamp-3 text-[15px]")}>
          {post.excerpt}
        </p>
        <p className="mt-auto pt-2 text-[13px] text-muted">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        </p>
      </div>
    </article>
  );
}
