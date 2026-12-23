"use client"

import { CheckoutFormPage } from "./checkout-form"
import { CheckoutGuard } from "./checkout-guard"

export function CheckoutScreen() {
  return (
    <CheckoutGuard>
      {(userId) => <CheckoutFormPage key={userId} userId={userId} />}
    </CheckoutGuard>
  )
}
