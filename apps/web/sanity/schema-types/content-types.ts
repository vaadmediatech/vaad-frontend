import { DocumentTextIcon } from "@sanity/icons/DocumentText"
import { HelpCircleIcon } from "@sanity/icons/HelpCircle"
import { StarIcon } from "@sanity/icons/Star"
import { defineArrayMember, defineField, defineType } from "sanity"

export const faqType = defineType({
  name: "faq",
  title: "FAQ",
  type: "document",
  icon: HelpCircleIcon,
  fields: [
    defineField({
      name: "question",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "answer",
      type: "blockContent",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "order", type: "number", initialValue: 0 }),
  ],
  preview: { select: { title: "question" } },
})

export const legalPageType = defineType({
  name: "legalPage",
  title: "Legal page",
  type: "document",
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "body",
      type: "blockContent",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "effectiveDate", type: "date" }),
  ],
})

export const blogSettingsType = defineType({
  name: "blogSettings",
  title: "Blog settings",
  type: "document",
  icon: StarIcon,
  fields: [
    defineField({
      name: "featuredPosts",
      title: "Featured posts",
      description:
        "Choose up to five posts in display order. Remaining places use the latest posts.",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "post" }] })],
      validation: (rule) => rule.max(5).unique(),
    }),
  ],
})
