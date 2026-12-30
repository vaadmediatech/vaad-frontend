"use client"

import type { Route } from "next"

import { useCheckoutIntent } from "../utils/checkout-intent"
import { CheckoutFormPage } from "./checkout-form"
import { CheckoutGuard } from "./checkout-guard"
import { CheckoutLayout } from "./checkout-layout"

export function CheckoutScreen() {
  const intent = useCheckoutIntent()
  const previousHref: Route =
    intent.mode === "direct"
      ? (`/billboards/${intent.item.billboardId}` as Route)
      : "/cart"
  return (
    <CheckoutLayout
      title="Booking summary"
      previousHref={previousHref}
      previousLabel={intent.mode === "direct" ? "Billboard" : "Cart"}
    >
      <CheckoutGuard>
        {(userId) => (
          <CheckoutFormPage key={userId} userId={userId} intent={intent} />
        )}
      </CheckoutGuard>
    </CheckoutLayout>
  )
}
