import type { SiteMetadataConfig } from "@vaad/seo"

import { env } from "@/env"

export const siteConfig = {
  name: "VAAD+",
  title: "VAAD+ | Outdoor Advertising",
  titleTemplate: "%s | VAAD+",
  description:
    "Discover billboard advertising and media services to put your brand in front of more people.",
  siteUrl: env.NEXT_PUBLIC_SITE_URL,
  image: "https://ik.imagekit.io/ltrteacsu/vaad/web-og-image.png?tr=w-1200",
} as const satisfies SiteMetadataConfig
