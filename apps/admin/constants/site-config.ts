import type { SiteMetadataConfig } from "@vaad/seo"

import { env } from "@/env"

export const siteConfig = {
  name: "VAAD Admin",
  title: "VAAD Admin",
  titleTemplate: "%s | VAAD Admin",
  description: "Manage VAAD campaigns, bookings, partners, and customers.",
  siteUrl: env.NEXT_PUBLIC_SITE_URL,
  image: "https://ik.imagekit.io/ltrteacsu/vaad/admin-og-image.png?tr=w-1200",
  robots: { index: false, follow: false },
} as const satisfies SiteMetadataConfig
