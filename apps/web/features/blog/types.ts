import type { PostsQueryResult } from "@/sanity/sanity-types"

export type BlogPost = PostsQueryResult[number]

export type BlogCardData = {
  id: string
  slug: string
  title: string
  image: string | null
  imageAlt: string
  author: string | null
  avatar: string | null
  date: string | null
  minutes: number
  categories: { title: string; slug: string }[]
  excerpt: string
}
