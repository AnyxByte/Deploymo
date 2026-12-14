import { defineArrayMember, defineField, defineType } from "sanity";

// What the founder fills in for every blog post. Descriptions under each field
// show up in the editor as hints.
export const post = defineType({
  name: "post",
  title: "Blog post",
  type: "document",
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "content",
      description: "Use the words people search for, e.g. \"Promoter charges per day in Mumbai\". Ideally under 60 characters.",
      validation: (r) => r.required().max(90),
    }),
    defineField({
      name: "slug",
      title: "URL",
      type: "slug",
      group: "content",
      description: "Click \"Generate\". Becomes deploymo.com/blog/your-url. Don't change it after publishing.",
      options: { source: "title", maxLength: 80 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Short summary",
      type: "text",
      rows: 3,
      group: "content",
      description: "1–2 sentences. Shown on the blog page and in Google results. 120–160 characters is ideal.",
      validation: (r) => r.required().min(50).max(200),
    }),
    defineField({
      name: "mainImage",
      title: "Cover photo",
      type: "image",
      group: "content",
      options: { hotspot: true },
      description: "A real event photo works best. Landscape, at least 1600px wide.",
      fields: [
        defineField({
          name: "alt",
          title: "Describe the photo",
          type: "string",
          description: "e.g. \"Brand promoters at a mall activation in Andheri\". Helps Google Images and blind visitors.",
          validation: (r) => r.required(),
        }),
      ],
      validation: (r) => r.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
      group: "content",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "author",
      title: "Author",
      type: "reference",
      to: [{ type: "author" }],
      group: "content",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Published on",
      type: "datetime",
      group: "content",
      description: "Set a future date to schedule the post.",
      initialValue: () => new Date().toISOString(),
      validation: (r) => r.required(),
    }),
    defineField({
      name: "body",
      title: "Article",
      type: "array",
      group: "content",
      description: "Use \"Heading 2\" for main sections (they become the table of contents) and \"Heading 3\" inside them.",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading 2", value: "h2" },
            { title: "Heading 3", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
          lists: [
            { title: "Bullets", value: "bullet" },
            { title: "Numbers", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [
                  {
                    name: "href",
                    type: "url",
                    title: "URL",
                    description: "For pages on this site, use a path like /contact or /our-work.",
                    validation: (r) => r.uri({ allowRelative: true, scheme: ["http", "https", "mailto", "tel"] }),
                  },
                ],
              },
            ],
          },
        }),
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            { name: "alt", type: "string", title: "Describe the photo", validation: (r) => r.required() },
            { name: "caption", type: "string", title: "Caption (optional)" },
          ],
        }),
      ],
      validation: (r) => r.required(),
    }),
    defineField({
      name: "faqs",
      title: "FAQs (optional)",
      type: "array",
      group: "content",
      description: "Common questions on this topic. Shown at the end of the post and can appear directly in Google results.",
      of: [
        defineArrayMember({
          type: "object",
          name: "faq",
          fields: [
            { name: "question", type: "string", title: "Question", validation: (r) => r.required() },
            { name: "answer", type: "text", rows: 3, title: "Answer", validation: (r) => r.required() },
          ],
          preview: { select: { title: "question", subtitle: "answer" } },
        }),
      ],
    }),
    defineField({
      name: "seoTitle",
      title: "Google title (optional)",
      type: "string",
      group: "seo",
      description: "Only if the title shown in Google should differ from the post title. Under 60 characters.",
      validation: (r) => r.max(65),
    }),
  ],
  orderings: [{ title: "Newest first", name: "publishedDesc", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: {
    select: { title: "title", media: "mainImage", date: "publishedAt", category: "category.title" },
    prepare: ({ title, media, date, category }) => ({
      title,
      media,
      subtitle: [category, date && new Date(date).toLocaleDateString("en-IN")].filter(Boolean).join(" · "),
    }),
  },
});
