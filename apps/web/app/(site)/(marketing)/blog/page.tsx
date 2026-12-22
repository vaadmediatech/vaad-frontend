import type { Metadata } from "next"

import { MarketingPage } from "@/features/marketing/components/marketing-page"

export const metadata: Metadata = { title: "Blog" }

export default function Page() {
  return (
    <MarketingPage
      title="Blog"
      description="Explore news and insights from VAAD+."
    />
  )
}
