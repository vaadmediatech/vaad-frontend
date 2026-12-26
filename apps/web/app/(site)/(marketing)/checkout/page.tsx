import { createPageMetadata } from "@vaad/seo"
import type { Metadata } from "next"

import { CheckoutHero } from "@/features/checkout/components/checkout-hero"
import { CheckoutLayout } from "@/features/checkout/components/checkout-layout"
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
      <CheckoutLayout title="Booking summary">
        <CheckoutScreen />
      </CheckoutLayout>
    </>
  )
}
