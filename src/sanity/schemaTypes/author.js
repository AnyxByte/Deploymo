import { defineField, defineType } from "sanity";

export const author = defineType({
  name: "author",
  title: "Author",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      description: "e.g. \"Founder, Deploymo\"",
    }),
    defineField({ name: "image", title: "Photo", type: "image", options: { hotspot: true } }),
    defineField({
      name: "bio",
      title: "Short bio",
      type: "text",
      rows: 3,
      description: "1–2 sentences about your experience in event staffing. Shown under each post; it helps Google trust the article.",
    }),
  ],
  preview: { select: { title: "name", subtitle: "role", media: "image" } },
});
