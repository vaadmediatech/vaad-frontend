"use client"

import {
  LoadingButton,
  type LoadingButtonProps,
} from "@vaad/ui/components/loading-button"

/** Shared payment action presentation. Callers own the order-specific request. */
export function PaymentButton({
  children = "Pay Now",
  loadingText = "Starting payment…",
  ...props
}: LoadingButtonProps) {
  return (
    <LoadingButton type="button" loadingText={loadingText} {...props}>
      {children}
    </LoadingButton>
  )
}
