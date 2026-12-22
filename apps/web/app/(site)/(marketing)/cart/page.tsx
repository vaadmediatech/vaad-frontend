import type { Metadata } from "next"

import { MarketingPage } from "@/features/marketing/components/marketing-page"

export const metadata: Metadata = { title: "My Cart" }

export default function Page() {
  return (
    <MarketingPage title="My Cart" description="Review your selected boards." />
  )
}
