import type { SiteMetadataConfig } from "@vaad/seo"

import { env } from "@/env"

export const siteConfig = {
  name: "VAAD Media Partners",
  title: "VAAD Media Partners",
  titleTemplate: "%s | VAAD Media Partners",
  description:
    "Manage your VAAD media partner profile and billboard campaigns.",
  siteUrl: env.NEXT_PUBLIC_SITE_URL,
  image:
    "https://ik.imagekit.io/ltrteacsu/vaad/partners-og-image.png?tr=w-1200",
} as const satisfies SiteMetadataConfig
