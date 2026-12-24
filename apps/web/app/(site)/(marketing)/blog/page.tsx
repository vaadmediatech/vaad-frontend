import type { Metadata } from "next"

import { BlogList } from "@/features/blog/components/blog-list"
import { toBlogCard } from "@/features/blog/lib"
import { getBlogPosts, getFeaturedPosts } from "@/features/blog/services/api"
import { selectFeatured } from "@/features/blog/utils"
import { ContentHero } from "@/features/content/components/content-hero"

export const metadata: Metadata = {
  title: "Blog",
  description: "News and insights on outdoor advertising from VAAD+.",
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const [posts, featured, params] = await Promise.all([
    getBlogPosts(),
    getFeaturedPosts(),
    searchParams,
  ])
  const cards = posts.flatMap((post) => {
    const card = toBlogCard(post)
    return card ? [card] : []
  })
  const selected = selectFeatured(posts, featured)
  return (
    <>
      <ContentHero
        title="Blog"
        description="Stay ahead with our latest thinking. Stay informed on everything shaping outdoor advertising."
      />
      <main className="mx-auto max-w-[1600px] px-6 py-12 md:px-12 lg:px-20">
        <div className="rounded-xl bg-muted/50 p-5 md:p-8">
          <BlogList
            posts={cards}
            featuredIds={selected.map((post) => post._id)}
            initialSearch={params.q}
          />
        </div>
      </main>
    </>
  )
}
