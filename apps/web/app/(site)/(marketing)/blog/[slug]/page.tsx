import { ShimmerImage } from "@vaad/ui/components/image"
import type { Metadata, Route } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { ContentHero } from "@/components/content-hero"
import { BlogMeta } from "@/features/blog/components/blog-card"
import { BlogSearchInput } from "@/features/blog/components/blog-search-input"
import { BlogShare } from "@/features/blog/components/blog-share"
import { toBlogCard } from "@/features/blog/lib"
import {
  getBlogPost,
  getBlogSlugs,
  getFeaturedPosts,
  getRelatedPosts,
} from "@/features/blog/services/api"
import { selectFeatured } from "@/features/blog/utils"
import { PortableContent } from "@/sanity/components/portable-content"

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  try {
    const posts = await getBlogSlugs()
    const slugs = new Set(
      posts.flatMap((post) => (post.slug ? [post.slug] : []))
    )
    return Array.from(slugs, (slug) => ({ slug }))
  } catch (error) {
    console.error("Failed to generate blog static parameters", error)
    return []
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPost(slug)
  if (!post?.title) return { title: "Blog" }
  const card = toBlogCard(post)
  return {
    title: post.title,
    description: card?.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: card?.excerpt,
      url: `/blog/${slug}`,
      images: card?.image ? [card.image] : [],
    },
    twitter: {
      card: card?.image ? "summary_large_image" : "summary",
      title: post.title,
      description: card?.excerpt,
      ...(card?.image ? { images: [card.image] } : {}),
    },
  }
}

export default async function Page({ params }: Props) {
  const post = await getBlogPost((await params).slug)
  if (!post) notFound()
  const card = toBlogCard(post)
  if (!card) notFound()
  const [recent, featured] = await Promise.all([
    getRelatedPosts(card.slug),
    getFeaturedPosts(),
  ])
  const posts = [...(featured ?? []), ...recent].filter(
    (item) => item._id !== card.id
  )
  const related = selectFeatured(posts, featured)
    .flatMap((item) => {
      const candidate = toBlogCard(item)
      return candidate ? [candidate] : []
    })
    .slice(0, 3)
  return (
    <>
      <ContentHero
        title="Blog"
        description="Stay ahead with our latest thinking. Stay informed on everything shaping outdoor advertising."
      />
      <main className="mx-auto max-w-[1600px] space-y-5 px-4 py-12 md:px-12 lg:px-20">
        <header className="space-y-3">
          <h1 className="text-3xl font-semibold md:text-4xl">{card.title}</h1>
          <BlogMeta post={card} />
        </header>
        {card.image && (
          <div className="relative aspect-[2.7/1] overflow-hidden rounded-lg">
            <ShimmerImage
              src={card.image}
              alt={card.imageAlt}
              loading="eager"
              fetchPriority="high"
              sizes="100vw"
              className="size-full"
            />
          </div>
        )}
        <div className="grid gap-8 rounded-xl bg-muted/50 p-5 md:grid-cols-[minmax(0,2.2fr)_minmax(220px,1fr)] md:p-8">
          <article>
            <h2 className="mb-3 text-xl font-medium">{card.title}</h2>
            <PortableContent value={post.body} />
            <BlogShare slug={card.slug} title={card.title} />
          </article>
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <form action="/blog" method="get">
              <label className="sr-only" htmlFor="blog-search">
                Search blog
              </label>
              <BlogSearchInput
                id="blog-search"
                name="q"
                placeholder="Search posts..."
              />
            </form>
            <h2 className="font-semibold">Featured posts</h2>
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/blog/${encodeURIComponent(item.slug)}` as Route}
                className="flex items-start gap-3 rounded-lg bg-background p-3"
              >
                {item.image && (
                  <span className="h-16 w-24 shrink-0 overflow-hidden rounded">
                    <ShimmerImage
                      src={item.image}
                      alt=""
                      width={96}
                      height={64}
                      className="size-full"
                    />
                  </span>
                )}
                <span className="text-sm">
                  <span className="block text-xs text-muted-foreground">
                    {item.date}
                  </span>
                  {item.title}
                </span>
              </Link>
            ))}
          </aside>
        </div>
      </main>
    </>
  )
}
