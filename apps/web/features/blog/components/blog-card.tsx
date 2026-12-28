import { ShimmerImage } from "@vaad/ui/components/image"
import { ArrowRight, CalendarDays } from "lucide-react"
import type { Route } from "next"
import Link from "next/link"

import type { BlogCardData } from "../types"

export function BlogMeta({ post }: { post: BlogCardData }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted-foreground">
      {post.author && (
        <span className="flex items-center gap-2">
          {post.avatar && (
            <span className="size-6 shrink-0 overflow-hidden rounded-full">
              <ShimmerImage
                src={post.avatar}
                alt=""
                width={24}
                height={24}
                className="size-full"
              />
            </span>
          )}
          By {post.author}
        </span>
      )}
      {post.date && (
        <span className="flex items-center gap-1">
          <CalendarDays size={14} />
          {post.date}
        </span>
      )}
      <span>{post.minutes} min read</span>
      <span className="ml-auto flex flex-wrap gap-1">
        {post.categories.map((category) => (
          <span key={category.slug} className="rounded-full bg-muted px-2 py-1">
            {category.title}
          </span>
        ))}
      </span>
    </div>
  )
}

export function BlogCard({
  post,
  wide = false,
}: {
  post: BlogCardData
  wide?: boolean
}) {
  const href = `/blog/${encodeURIComponent(post.slug)}` as Route
  return (
    <article className="min-w-0 space-y-3">
      {post.image && (
        <Link
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          className={
            wide
              ? "relative block aspect-[2.1/1] overflow-hidden rounded-lg lg:aspect-3/1"
              : "relative block aspect-[2.1/1] overflow-hidden rounded-lg"
          }
        >
          <ShimmerImage
            src={post.image}
            alt=""
            sizes={wide ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
            className="size-full"
          />
        </Link>
      )}
      <BlogMeta post={post} />
      <h3 className="font-semibold">
        <Link href={href} className="hover:text-primary">
          {post.title}
        </Link>
      </h3>
      {post.excerpt && (
        <p className="text-sm text-muted-foreground">{post.excerpt}</p>
      )}
      <Link
        href={href}
        className="inline-flex items-center gap-2 text-sm font-medium text-primary"
      >
        Read more <ArrowRight size={15} />
      </Link>
    </article>
  )
}
