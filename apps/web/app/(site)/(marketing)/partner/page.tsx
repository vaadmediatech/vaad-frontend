import type { Metadata } from "next"

import { MarketingPage } from "@/features/marketing/components/marketing-page"

export const metadata: Metadata = { title: "Partner with VAAD+" }

export default function Page() {
  return (
    <MarketingPage
      title="Partner with VAAD+"
      description="Explore opportunities to partner with VAAD+."
    />
  )
}
