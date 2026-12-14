import Image from "next/image";
import Link from "next/link";
import { PortableText } from "next-sanity";
import { urlFor } from "@/sanity/image";
import { blockText, slugify } from "./utils";

// Sanity image ids contain the size: "image-abc123-2000x1333-jpg"
function imageSize(value) {
  const m = /-(\d+)x(\d+)-/.exec(value?.asset?._ref || "");
  return m ? { width: Number(m[1]), height: Number(m[2]) } : { width: 1400, height: 933 };
}

// How each part of the article written in Sanity is shown on the site.
const components = {
  block: {
    normal: ({ children }) => <p className="mb-5 leading-[1.8]">{children}</p>,
    h2: ({ children, value }) => (
      <h2
        id={slugify(blockText(value))}
        className="mb-4 mt-12 scroll-mt-28 font-display text-[clamp(24px,3vw,30px)] font-bold leading-tight text-ink first:mt-0"
      >
        {children}
      </h2>
    ),
    h3: ({ children }) => <h3 className="mb-3 mt-8 font-display text-xl font-bold leading-snug text-ink">{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="my-8 border-l-4 border-accent bg-accent-bg py-4 pl-6 pr-4 text-lg italic text-ink">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="mb-5 flex list-disc flex-col gap-2 pl-6 marker:text-accent">{children}</ul>,
    number: ({ children }) => (
      <ol className="mb-5 flex list-decimal flex-col gap-2 pl-6 marker:font-semibold marker:text-accent">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li className="pl-1 leading-[1.7]">{children}</li>,
    number: ({ children }) => <li className="pl-1 leading-[1.7]">{children}</li>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
    link: ({ children, value }) => {
      const href = value?.href || "#";
      const cls = "font-semibold text-accent underline underline-offset-2 hover:text-accent-dark";
      // Links to our own pages stay on the site; other sites open in a new tab
      if (href.startsWith("/")) return <Link href={href} className={cls}>{children}</Link>;
      return (
        <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null;
      const { width, height } = imageSize(value);
      return (
        <figure className="my-8">
          <Image
            src={urlFor(value).width(1400).url()}
            alt={value.alt || ""}
            width={width}
            height={height}
            sizes="(max-width: 768px) 100vw, 760px"
            className="h-auto w-full rounded-2xl"
          />
          {value.caption && <figcaption className="mt-2 text-center text-sm text-muted">{value.caption}</figcaption>}
        </figure>
      );
    },
  },
};

export default function PostBody({ value }) {
  return (
    <div className="text-[17px] text-[#374151] sm:text-[18px]">
      <PortableText value={value} components={components} />
    </div>
  );
}
