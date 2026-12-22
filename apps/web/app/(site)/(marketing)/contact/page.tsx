import type { Metadata } from "next"

import { MarketingPage } from "@/features/marketing/components/marketing-page"

export const metadata: Metadata = { title: "Contact Us" }

export default function Page() {
  return (
    <MarketingPage
      title="Contact Us"
      description="Get in touch with the VAAD+ team."
    />
  )
}
