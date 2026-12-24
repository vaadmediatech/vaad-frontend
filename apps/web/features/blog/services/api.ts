import { cache } from "react"

import { client } from "@/sanity/lib/client"
import {
  featuredPostsQuery,
  postBySlugQuery,
  postSlugsQuery,
  postsQuery,
  relatedPostsQuery,
} from "@/sanity/queries/post-queries"

export const getBlogPosts = cache(() =>
  client.fetch(
    postsQuery,
    {},
    { next: { revalidate: 60, tags: ["sanity:blog"] } }
  )
)
export const getFeaturedPosts = cache(() =>
  client.fetch(
    featuredPostsQuery,
    {},
    { next: { revalidate: 60, tags: ["sanity:blog"] } }
  )
)
export const getBlogPost = cache((slug: string) =>
  client.fetch(
    postBySlugQuery,
    { slug },
    { next: { revalidate: 60, tags: ["sanity:blog"] } }
  )
)

export const getRelatedPosts = cache((slug: string) =>
  client.fetch(
    relatedPostsQuery,
    { slug },
    {
      next: { revalidate: 60, tags: ["sanity:blog"] },
    }
  )
)

// Build-time slugs should reflect the latest published documents.
export const getBlogSlugs = () =>
  client.withConfig({ useCdn: false }).fetch(
    postSlugsQuery,
    {},
    {
      perspective: "published",
      stega: false,
    }
  )
