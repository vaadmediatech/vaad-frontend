import type { Metadata } from "next"

export type SiteMetadataConfig = {
  name: string
  title: string
  titleTemplate: string
  description: string
  siteUrl: string
  image?: string
  robots?: Metadata["robots"]
}

export type PageMetadataConfig = {
  title: string
  description: string
  path?: string
  noIndex?: boolean
}

/** Builds consistent app defaults while leaving app-specific copy in each app. */
export function createSiteMetadata(config: SiteMetadataConfig): Metadata {
  const metadataBase = new URL(config.siteUrl)

  return {
    metadataBase,
    applicationName: config.name,
    title: {
      default: config.title,
      template: config.titleTemplate,
    },
    description: config.description,
    ...(config.robots ? { robots: config.robots } : {}),
    openGraph: {
      type: "website",
      siteName: config.name,
      title: config.title,
      description: config.description,
      ...(config.image ? { images: [{ url: config.image }] } : {}),
    },
    twitter: {
      card: config.image ? "summary_large_image" : "summary",
      title: config.title,
      description: config.description,
      ...(config.image ? { images: [config.image] } : {}),
    },
  }
}

/** Builds consistent page metadata, with canonical URLs only for public routes. */
export function createPageMetadata(config: PageMetadataConfig): Metadata {
  return {
    title: config.title,
    description: config.description,
    ...(config.path ? { alternates: { canonical: config.path } } : {}),
    ...(config.noIndex ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      type: "website",
      title: config.title,
      description: config.description,
      ...(config.path ? { url: config.path } : {}),
    },
    twitter: {
      card: "summary",
      title: config.title,
      description: config.description,
    },
  }
}
