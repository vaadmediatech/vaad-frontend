"use client"

import { Button } from "@vaad/ui/components/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@vaad/ui/components/input-group"
import { Search, X } from "lucide-react"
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
        <InputGroup className="w-full md:max-w-xs">
          <InputGroupAddon>
            <Search aria-hidden="true" />
          </InputGroupAddon>
          <InputGroupInput
            type="search"
            aria-label="Search posts by title or author"
            placeholder="Search posts..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          {search && (
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                aria-label="Clear search"
                onClick={() => setSearch("")}
              >
                <X aria-hidden="true" />
              </InputGroupButton>
            </InputGroupAddon>
          )}
        </InputGroup>
      </div>
      {!filtering && featured.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Recent blog posts</h2>
          <BlogCarousel posts={featured} />
        </section>
      )}
      <section className="space-y-5" aria-live="polite">
        <p className="text-sm text-muted-foreground">
          {filtering
            ? `${filtered.length} ${filtered.length === 1 ? "article" : "articles"} matching ${search.trim() ? `“${search.trim()}”` : "this category"}`
            : `${remaining.length} more ${remaining.length === 1 ? "article" : "articles"}`}
        </p>
        {remaining.length ? (
          <>
            <h2 className="text-lg font-semibold">
              {filtering ? "Search results" : "More blog posts"}
            </h2>
            <div className="grid gap-8 md:grid-cols-2">
              {remaining.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          </>
        ) : filtering ? (
          <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-border/60 bg-background/60 px-6 py-12 text-center">
            <span className="mb-5 flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <Search aria-hidden="true" className="size-6" />
            </span>
            <h2 className="text-2xl font-medium tracking-tight">
              Nothing matches that yet.
            </h2>
            <p className="mt-3 max-w-md text-muted-foreground">
              Try another topic, or clear the filters to browse all articles.
            </p>
            <Button
              type="button"
              variant="secondary"
              className="mt-7"
              onClick={() => {
                setSearch("")
                void setCategory(null)
              }}
            >
              Show all articles
            </Button>
          </div>
        ) : (
          <p className="rounded-xl bg-background/60 px-5 py-8 text-center text-muted-foreground">
            No additional posts yet.
          </p>
        )}
      </section>
    </div>
  )
}
