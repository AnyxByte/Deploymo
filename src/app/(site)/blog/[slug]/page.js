import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import FaqList from "@/components/ui/FaqList";
import { buttonClasses } from "@/components/ui/Button";
import PostBody from "@/components/blog/PostBody";
import PostCard from "@/components/blog/PostCard";
import QuoteCta from "@/components/sections/shared/QuoteCta";
import {
  formatDate,
  headingsOf,
  readingMinutes,
} from "@/components/blog/utils";
import { pageMetadata } from "@/seo/metadata";
import {
  graph,
  organizationSchema,
  websiteSchema,
  breadcrumbSchema,
  faqSchema,
} from "@/seo/schema";
import { getPost, getPostSlugs, getRelatedPosts } from "@/sanity/queries";
import { urlFor } from "@/sanity/image";
import { site, telHref } from "@/data/site";

// Posts are pre-built at deploy time. New posts and edits appear within a
// minute of publishing, without a redeploy.
export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post)
    return {
      title: { absolute: "Page not found | Deploymo" },
      robots: { index: false, follow: true },
    };
  const title = `${post.seoTitle || post.title} | Deploymo`;
  const image = post.mainImage?.asset
    ? urlFor(post.mainImage).width(1200).height(630).fit("crop").url()
    : undefined;
  const base = pageMetadata({
    title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post._updatedAt,
      authors: post.author?.name ? [post.author.name] : undefined,
      ...(image && {
        images: [
          { url: image, width: 1200, height: 630, alt: post.mainImage.alt },
        ],
      }),
    },
    twitter: {
      ...base.twitter,
      card: "summary_large_image",
      ...(image && { images: [image] }),
    },
  };
}

// One shared column so the header, cover photo and article line up
const column = "mx-auto w-full max-w-[1100px] px-5 sm:px-7";

function blogPostingSchema(post) {
  const url = `${site.url}/blog/${post.slug}`;
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    headline: post.title,
    description: post.excerpt,
    image: post.mainImage?.asset
      ? urlFor(post.mainImage).width(1200).url()
      : undefined,
    datePublished: post.publishedAt,
    dateModified: post._updatedAt,
    inLanguage: "en-IN",
    articleSection: post.category?.title,
    author: post.author
      ? {
          "@type": "Person",
          name: post.author.name,
          jobTitle: post.author.role,
        }
      : undefined,
    publisher: { "@id": `${site.url}/#organization` },
    isPartOf: { "@id": `${site.url}/#website` },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const related = await getRelatedPosts(post.slug, post.category?.slug);
  const toc = headingsOf(post.body);
  const faqs = (post.faqs || []).map((f) => ({ q: f.question, a: f.answer }));
  const minutes = readingMinutes(post.characters);

  return (
    <>
      <JsonLd
        data={graph(
          organizationSchema(),
          websiteSchema(),
          blogPostingSchema(post),
          breadcrumbSchema([
            ["Home", "/"],
            ["Blog", "/blog"],
            [post.title, `/blog/${post.slug}`],
          ]),
          ...(faqs.length ? [faqSchema(faqs)] : []),
        )}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
      />

      <article>
        {/* Header */}
        <header className="bg-ink text-white">
          <div
            className={`${column} flex flex-col gap-5 pb-12 pt-10 sm:pb-14 sm:pt-14`}
          >
            {post.category && (
              <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-accent-pale">
                {post.category.title}
              </p>
            )}
            <h1 className="max-w-[860px] font-display text-[clamp(32px,5vw,52px)] font-bold leading-[1.08] tracking-[-0.02em]">
              {post.title}
            </h1>
            <p className="max-w-[760px] text-[19px] leading-relaxed text-muted-light">
              {post.excerpt}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-lighter">
              {post.author && (
                <span className="flex items-center gap-2.5">
                  {post.author.image?.asset && (
                    <Image
                      src={urlFor(post.author.image)
                        .width(80)
                        .height(80)
                        .fit("crop")
                        .url()}
                      alt=""
                      width={32}
                      height={32}
                      className="size-8 rounded-full object-cover"
                    />
                  )}
                  <span className="font-semibold text-white">
                    {post.author.name}
                  </span>
                </span>
              )}
              <span aria-hidden="true">·</span>
              <time dateTime={post.publishedAt}>
                {formatDate(post.publishedAt)}
              </time>
              <span aria-hidden="true">·</span>
              <span>{minutes} min read</span>
            </div>
          </div>
        </header>

        {/* Cover photo, overlapping the dark header */}
        {post.mainImage?.asset && (
          <div className="bg-[linear-gradient(to_bottom,var(--color-ink)_50%,white_50%)]">
            <div className={column}>
              <Image
                src={urlFor(post.mainImage)
                  .width(2000)
                  .height(1125)
                  .fit("crop")
                  .url()}
                alt={post.mainImage.alt || ""}
                width={2000}
                height={1125}
                priority
                sizes="(max-width: 1100px) 100vw, 1060px"
                className="aspect-video h-auto w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        )}

        {/* Body + sidebar */}
        <div className="bg-white py-12 sm:py-16">
          <div
            className={`${column} grid gap-12 lg:grid-cols-[minmax(0,1fr)_280px]`}
          >
            <div className="min-w-0 max-w-[720px]">
              {/* Table of contents on mobile */}
              {toc.length > 2 && (
                <nav
                  aria-label="In this guide"
                  className="mb-10 rounded-2xl bg-grey p-6 lg:hidden"
                >
                  <p className="mb-3 text-[13px] font-bold uppercase tracking-[0.1em] text-muted">
                    In this guide
                  </p>
                  <ol className="flex list-decimal flex-col gap-2 pl-5 marker:text-accent">
                    {toc.map((h) => (
                      <li key={h.id}>
                        <a
                          href={`#${h.id}`}
                          className="text-ink no-underline hover:text-accent"
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              <PostBody value={post.body} />

              {faqs.length > 0 && (
                <section aria-labelledby="post-faq-title" className="mt-14">
                  <h2
                    id="post-faq-title"
                    className="mb-6 font-display text-[clamp(24px,3vw,30px)] font-bold text-ink"
                  >
                    Frequently asked questions
                  </h2>
                  <FaqList items={faqs} />
                </section>
              )}

              {/* Author box: tells Google (and readers) who wrote this and why to trust it */}
              {post.author && (
                <aside className="mt-14 flex gap-5 rounded-2xl border border-line p-6">
                  {post.author.image?.asset && (
                    <Image
                      src={urlFor(post.author.image)
                        .width(160)
                        .height(160)
                        .fit("crop")
                        .url()}
                      alt={post.author.name}
                      width={64}
                      height={64}
                      className="size-16 shrink-0 rounded-full object-cover"
                    />
                  )}
                  <div>
                    <p className="font-display text-lg font-bold text-ink">
                      {post.author.name}
                    </p>
                    {post.author.role && (
                      <p className="mb-2 text-sm text-muted">
                        {post.author.role}
                      </p>
                    )}
                    {post.author.bio && (
                      <p className="text-[15px] leading-relaxed text-[#374151]">
                        {post.author.bio}
                      </p>
                    )}
                  </div>
                </aside>
              )}
            </div>

            {/* Sidebar: contents + quote, sticky on desktop */}
            <aside className="hidden lg:block">
              <div className="sticky top-28 flex flex-col gap-6">
                {toc.length > 2 && (
                  <nav aria-label="In this guide">
                    <p className="mb-3 text-[13px] font-bold uppercase tracking-[0.1em] text-muted">
                      In this guide
                    </p>
                    <ol className="flex flex-col gap-1 border-l-2 border-line">
                      {toc.map((h) => (
                        <li key={h.id}>
                          <a
                            href={`#${h.id}`}
                            className="-ml-0.5 block border-l-2 border-transparent py-1 pl-4 text-[15px] leading-snug text-muted no-underline hover:border-accent hover:text-ink"
                          >
                            {h.text}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                )}
                <div className="rounded-2xl bg-ink p-6 text-white">
                  <p className="mb-2 font-display text-xl font-bold leading-snug">
                    Need event staff in Mumbai?
                  </p>
                  <p className="mb-5 text-[15px] leading-relaxed text-muted-light">
                    Promoters, hostesses, anchors and more. Urgent staff ready
                    in 30 minutes.
                  </p>
                  <Link
                    href="#quote"
                    className={buttonClasses({ size: "block" })}
                  >
                    Get a quote
                  </Link>
                  <a
                    href={telHref}
                    className="mt-3 block text-center text-sm font-semibold text-accent-pale hover:text-white"
                  >
                    or call {site.phoneDisplay}
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <Section tone="grey" aria-labelledby="related-title">
          <Container className="flex flex-col gap-8">
            <h2
              id="related-title"
              className="font-display text-[clamp(26px,3.5vw,36px)] font-bold leading-tight"
            >
              More guides
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p._id} post={p} headingLevel="h3" />
              ))}
            </div>
          </Container>
        </Section>
      )}

      <QuoteCta
        eyebrow="Hire event staff"
        title="Planning an event? Let's staff it."
      />
    </>
  );
}
