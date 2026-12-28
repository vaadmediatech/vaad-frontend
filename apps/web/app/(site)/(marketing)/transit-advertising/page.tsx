import { createPageMetadata } from "@vaad/seo"

import { MarketplacePage } from "@/features/home/components/marketplace-page"
import { QuoteSection } from "@/features/home/components/quote-section"
import { transitAdvertisingSections } from "@/features/home/data/marketplace-sections"

export const metadata = createPageMetadata({
  title: "Transit Advertising",
  description:
    "Explore transit advertising opportunities across Nigeria, including BRT, minibus, tricycle and bus shelter placements.",
  path: "/transit-advertising",
})

export default function TransitAdvertisingPage() {
  return (
    <>
      <MarketplacePage
        title="Transit Advertising"
        description="Advertise where people move every day. Explore transit media that puts your brand in front of Nigeria’s daily commuters."
        sections={transitAdvertisingSections}
      />
      <QuoteSection />
    </>
  )
}
