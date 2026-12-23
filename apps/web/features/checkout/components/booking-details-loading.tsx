import { Loading } from "@vaad/ui/components/loading"

import { CheckoutHero } from "./checkout-hero"
import { CheckoutLayout } from "./checkout-layout"

/** Keeps the order page structure visible while its session or data loads. */
export function BookingDetailsLoading() {
  return (
    <>
      <CheckoutHero
        title="Booking Details"
        description="Review your booking and payment information."
      />
      <CheckoutLayout title="Booking details">
        <div className="grid min-h-80 place-items-center" aria-busy="true">
          <Loading label="Loading booking…" />
        </div>
      </CheckoutLayout>
    </>
  )
}
