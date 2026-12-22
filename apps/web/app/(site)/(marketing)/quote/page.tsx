import type { Metadata } from "next"

import { MarketingPage } from "@/features/marketing/components/marketing-page"

export const metadata: Metadata = { title: "Get a Quick Quote" }

export default function Page() {
  return (
    <MarketingPage
      title="Get a Quick Quote"
      description="Request a quote for your outdoor advertising or print campaign."
    />
  )
}
