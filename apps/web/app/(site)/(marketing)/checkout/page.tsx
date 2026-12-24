import type { Metadata } from "next"

import { CheckoutHero } from "@/features/checkout/components/checkout-hero"
import { CheckoutLayout } from "@/features/checkout/components/checkout-layout"
import { CheckoutScreen } from "@/features/checkout/components/checkout-screen"

export const metadata: Metadata = { title: "Review Your Booking" }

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
