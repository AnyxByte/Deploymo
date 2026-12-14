import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import PostCard from "@/components/blog/PostCard";
import QuoteCta from "@/components/sections/shared/QuoteCta";
import { pageMetadata } from "@/seo/metadata";
import { graph, organizationSchema, websiteSchema, collectionPageSchema, breadcrumbSchema } from "@/seo/schema";
import { getPosts } from "@/sanity/queries";
import { site } from "@/data/site";

// Re-checks Sanity for new posts at most once a minute
export const revalidate = 60;

const title = "Event Staffing Blog | Guides for Hiring in Mumbai | Deploymo";
const description =
  "Practical guides for hiring event staff in Mumbai: promoter and hostess rates, expo stall checklists, staffing numbers and lessons from real events.";

export async function generateMetadata() {
  const posts = await getPosts();
  return {
    ...pageMetadata({ title, description, path: "/blog" }),
    // Keep an empty blog out of Google until the first post is live
    ...(posts.length === 0 && { robots: { index: false, follow: true } }),
  };
}

export default async function BlogPage() {
  const posts = await getPosts();
  const [featured, ...rest] = posts;

  return (
    <>
      <JsonLd
        data={graph(
          organizationSchema(),
          websiteSchema(),
          collectionPageSchema({
            path: "/blog",
            name: title,
            description,
            items: posts.map((p) => ({ name: p.title, description: p.excerpt })),
          }),
          breadcrumbSchema([["Home", "/"], ["Blog", "/blog"]]),
        )}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />

      <section aria-labelledby="blog-title" className="bg-ink text-white">
        <Container className="flex flex-col gap-5 pb-14 pt-10 sm:pb-16 sm:pt-14">
          <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-accent-pale">Deploymo blog</p>
          <h1 id="blog-title" className="max-w-[900px] font-display text-[clamp(36px,5.5vw,56px)] font-bold leading-[1.05] tracking-[-0.02em]">
            Guides for hiring event staff in Mumbai
          </h1>
          <p className="max-w-[720px] text-[19px] leading-relaxed text-muted-light">
            Rates, checklists and lessons from the events we staff every week, written by the Deploymo team.
          </p>
        </Container>
      </section>

      <Section tone="grey" aria-label="Blog posts">
        <Container>
          {posts.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <PostCard post={featured} featured />
              {rest.map((post) => (
                <PostCard key={post._id} post={post} />
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-[560px] rounded-2xl border border-line bg-white p-10 text-center">
              <p className="mb-2 font-display text-2xl font-bold text-ink">First guides coming soon</p>
              <p className="leading-relaxed text-muted">
                We&apos;re writing up our rate guides and event checklists. Need staff now? Call{" "}
                <a href={`tel:${site.phone}`} className="font-semibold text-accent underline">{site.phoneDisplay}</a>.
              </p>
            </div>
          )}
        </Container>
      </Section>

      <QuoteCta eyebrow="Hire event staff" title="Planning an event? Let's staff it." />
    </>
  );
}
