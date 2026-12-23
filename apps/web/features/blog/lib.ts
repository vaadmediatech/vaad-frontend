import type { PostBySlugQueryResult } from "@/sanity/sanity-types"
import { getImageUrl, getImageUrlWithDimensions } from "@/utils/sanity.utils"

import type { BlogCardData } from "./types"
import { formatPostDate, readingTime } from "./utils"

type BlogCardSource = Pick<
  NonNullable<PostBySlugQueryResult>,
  | "_id"
  | "title"
  | "slug"
  | "mainImage"
  | "author"
  | "categories"
  | "publishedAt"
  | "text"
  | "wordCount"
>

export function toBlogCard(post: BlogCardSource): BlogCardData | null {
  if (!post.slug?.current || !post.title) return null
  return {
    id: post._id,
    slug: post.slug.current,
    title: post.title,
    image: post.mainImage?.asset
      ? getImageUrl(post.mainImage, { width: 1400 })
      : null,
    imageAlt: post.mainImage?.alt || "",
    author: post.author?.name || null,
    avatar: post.author?.image?.asset
      ? getImageUrlWithDimensions(post.author.image, 80, 80)
      : null,
    date: formatPostDate(post.publishedAt),
    minutes: readingTime(post.wordCount),
    categories: (post.categories ?? []).flatMap((category) =>
      category.title && category.slug?.current
        ? [{ title: category.title, slug: category.slug.current }]
        : []
    ),
    excerpt:
      post.text?.length > 160
        ? post.text.slice(0, 157).replace(/\s+\S*$/, "") + "…"
        : post.text || "",
  }
}
