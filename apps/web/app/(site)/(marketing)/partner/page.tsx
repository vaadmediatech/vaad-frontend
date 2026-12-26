import { createPageMetadata } from "@vaad/seo"

import { MarketingPage } from "@/features/marketing/components/marketing-page"

export const metadata = createPageMetadata({
  title: "Partner with VAAD+",
  description:
    "Partner with VAAD+ to list media inventory and reach advertisers across Nigeria.",
  path: "/partner",
})

export default function Page() {
  return (
    <MarketingPage
      title="Partner with VAAD+"
      description="Explore opportunities to partner with VAAD+."
    />
  )
}
