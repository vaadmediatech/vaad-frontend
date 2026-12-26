import type { MetadataRoute } from "next"

import { env } from "@/env"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/auth",
        "/cart",
        "/checkout",
        "/dashboard",
        "/settings",
        "/studio",
      ],
    },
    sitemap: new URL("/sitemap.xml", env.NEXT_PUBLIC_SITE_URL).toString(),
  }
}
