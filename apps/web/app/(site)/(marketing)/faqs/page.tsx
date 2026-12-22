import type { Metadata } from "next"

import { MarketingPage } from "@/features/marketing/components/marketing-page"

export const metadata: Metadata = { title: "Frequently Asked Questions" }

export default function Page() {
  return (
    <MarketingPage
      title="Frequently Asked Questions"
      description="Find answers to common questions about VAAD+."
    />
  )
}
