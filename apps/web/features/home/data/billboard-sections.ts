import type { HomepageMediaType } from "@/features/billboards/schemas/homepage-media"

export const billboardSections = [
  {
    mediaType: "Static Billboard",
    title: "Static Billboards",
    description:
      "Reach high-traffic locations with consistent, always-on visibility that keeps your brand top of mind.",
  },
  {
    mediaType: "LED Billboard",
    title: "LED Billboards",
    description:
      "Capture attention with dynamic, high-impact digital displays designed for maximum visibility day and night.",
  },
  {
    mediaType: "Transit Advertising",
    title: "Transit Advertising",
    description:
      "Take your brand on the move and connect with audiences throughout their daily commute.",
  },
  {
    mediaType: "Lamppost Advertising",
    title: "Lamppost",
    description:
      "Stay visible along busy roads and key routes with repeated exposure that reinforces your message.",
  },
  {
    mediaType: "Airport Advertising",
    title: "Airport Advertising",
    description:
      "Engage a premium, high-value audience in a space designed for attention and dwell time.",
  },
] as const satisfies readonly {
  mediaType: HomepageMediaType
  title: string
  description: string
}[]

export const homepageExploreMediaTypes = [
  "Static Billboard",
  "LED Billboard",
  "Transit Advertising",
  "Lamppost Advertising",
  "Airport Advertising",
  "Bus Shelter",
  "Retail Store Advertising",
] as const satisfies readonly HomepageMediaType[]
