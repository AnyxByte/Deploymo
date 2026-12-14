import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import PostCard from "@/components/blog/PostCard";
import { getLatestPosts } from "@/sanity/queries";

// The 3 newest blog posts. Hidden until the first post is published.
export default async function Guides() {
  const posts = await getLatestPosts(3);
  if (posts.length === 0) return null;

  return (
    <Section tone="grey" aria-labelledby="guides-title">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="guides-title" className="font-display text-[clamp(30px,4vw,44px)] font-bold leading-[1.1]">
            Guides for hiring event staff
          </h2>
          <Link href="/blog" className="font-semibold text-accent hover:text-accent-dark">All guides →</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} headingLevel="h3" />
          ))}
        </div>
      </Container>
    </Section>
  );
}
