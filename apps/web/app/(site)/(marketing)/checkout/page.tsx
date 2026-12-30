import { createPageMetadata } from "@vaad/seo"
import { Loading } from "@vaad/ui/components/loading"
import type { Metadata } from "next"
import { Suspense } from "react"

import { CheckoutHero } from "@/features/checkout/components/checkout-hero"
import { CheckoutScreen } from "@/features/checkout/components/checkout-screen"

export const metadata: Metadata = createPageMetadata({
  title: "Review Your Booking",
  description: "Review your selected billboards and campaign booking details.",
  noIndex: true,
})

export default function Page() {
  return (
    <>
      <CheckoutHero />
      <Suspense fallback={<Loading label="Loading your booking…" />}>
        <CheckoutScreen />
      </Suspense>
    </>
  )
}
