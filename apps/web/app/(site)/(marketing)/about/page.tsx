import type { Metadata } from "next"

import { MarketingPage } from "@/features/marketing/components/marketing-page"

export const metadata: Metadata = { title: "About VAAD+" }

export default function Page() {
  return (
    <MarketingPage
      title="About VAAD+"
      description="Learn about VAAD+ and outdoor advertising."
    />
  )
}
