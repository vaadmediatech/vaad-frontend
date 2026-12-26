import type { MetadataRoute } from "next"

import { env } from "@/env"
import { getPublicBoardIds } from "@/features/billboards/services/actions/board-details"
import { getBlogSlugs } from "@/features/blog/services/api"
import { marketingServices } from "@/features/marketing/data/services"

const publicPaths = [
  "/",
  "/about",
  "/explore",
  "/services",
  "/quote",
  "/partner",
  "/contact",
  "/faqs",
  "/blog",
  "/legal/advertisers-booking-policy",
  "/legal/media-partner-policy",
  "/legal/privacy-policy",
  "/legal/terms-and-conditions",
  ...Object.keys(marketingServices).map((service) => `/services/${service}`),
  "/services/arcon-vetting",
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = env.NEXT_PUBLIC_SITE_URL
  const urls = new Set(
    publicPaths.map((path) => new URL(path, origin).toString())
  )

  const posts = await getBlogSlugs().catch(() => [])
  for (const post of posts) {
    if (post.slug) urls.add(new URL(`/blog/${post.slug}`, origin).toString())
  }

  for (const id of await getPublicBoardIds()) {
    urls.add(new URL(`/billboards/${id}`, origin).toString())
  }

  return [...urls].map((url) => ({ url }))
}
