"use client"

import { Button } from "@vaad/ui/components/button"

/** Checkout is introduced by the stacked payment PR. */
export function ProceedToCheckout({ onProceed }: { onProceed?: () => void }) {
  return (
    <Button disabled onClick={onProceed}>
      Checkout coming soon
    </Button>
  )
}
