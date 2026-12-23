"use client"

import { Input } from "@vaad/ui/components/input"
import { parseAsString, useQueryState } from "nuqs"
import { useState } from "react"

import type { BlogCardData } from "../types"
import { BlogCard } from "./blog-card"
import { BlogCarousel } from "./blog-carousel"

export function BlogList({
  posts,
  featuredIds,
  initialSearch = "",
}: {
  posts: BlogCardData[]
  featuredIds: string[]
  initialSearch?: string
}) {
  const [search, setSearch] = useState(initialSearch)
  const [category, setCategory] = useQueryState(
    "category",
    parseAsString.withDefault("").withOptions({ history: "push" })
  )
  const categories = [
    ...new Map(
      posts.flatMap((post) => post.categories).map((item) => [item.slug, item])
    ).values(),
  ]
  const filtered = posts.filter(
    (post) =>
      (!category || post.categories.some((item) => item.slug === category)) &&
      `${post.title} ${post.author ?? ""}`
        .toLowerCase()
        .includes(search.trim().toLowerCase())
  )
  const featured = featuredIds.flatMap((id) => {
    const post = posts.find((item) => item.id === id)
    return post ? [post] : []
  })
  const filtering = Boolean(category || search.trim())
  const remaining = filtering
    ? filtered
    : posts.filter((post) => !featuredIds.includes(post.id))
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {[{ title: "All", slug: "" }, ...categories].map((item) => (
            <button
              key={item.slug}
              type="button"
              aria-pressed={category === item.slug}
              onClick={() => void setCategory(item.slug || null)}
              className={
                category === item.slug
                  ? "rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground"
                  : "rounded-full border px-4 py-2 text-sm"
              }
            >
              {item.title}
            </button>
          ))}
        </div>
        <Input
          aria-label="Search posts by title or author"
          placeholder="Search posts..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="md:max-w-xs"
        />
      </div>
      {!filtering && featured.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Recent blog posts</h2>
          <BlogCarousel posts={featured} />
        </section>
      )}
      <section className="space-y-5">
        <h2 className="text-lg font-semibold">
          {filtering ? "Search results" : "More blog posts"}
        </h2>
        {remaining.length ? (
          <div className="grid gap-8 md:grid-cols-2">
            {remaining.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">
            {filtering
              ? "No posts match your search."
              : "No additional posts yet."}
          </p>
        )}
      </section>
    </div>
  )
}
