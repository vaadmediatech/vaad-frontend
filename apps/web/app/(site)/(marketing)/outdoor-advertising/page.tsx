import { createPageMetadata } from "@vaad/seo"

import { MarketplacePage } from "@/features/home/components/marketplace-page"
import { QuoteSection } from "@/features/home/components/quote-section"
import { outdoorAdvertisingSections } from "@/features/home/data/marketplace-sections"

export const metadata = createPageMetadata({
  title: "Outdoor Advertising Marketplace",
  description:
    "Explore and book outdoor advertising spaces across Nigeria, from static and LED billboards to airport and retail placements.",
  path: "/outdoor-advertising",
})

export default function OutdoorAdvertisingPage() {
  return (
    <>
      <MarketplacePage
        title="Outdoor Advertising Marketplace"
        description="Find and book billboards and other outdoor media across Nigeria. Discover available inventory, get quotes and manage your campaigns in one platform."
        sections={outdoorAdvertisingSections}
      />
      <QuoteSection />
    </>
  )
}
