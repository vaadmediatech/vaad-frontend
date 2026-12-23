"use client"

import { useSession } from "@vaad/auth/client"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { useRouter } from "next/navigation"

import { useCartStore } from "../store/cart-store"

export function ProceedToCheckout({ onProceed }: { onProceed?: () => void }) {
  const router = useRouter()
  const { status } = useSession()
  const count = useCartStore((state) => state.items.length)
  function proceed() {
    onProceed?.()
    router.push(
      status === "authenticated" ? "/checkout" : "/auth/login?next=%2Fcheckout"
    )
  }
  return (
    <LoadingButton
      pending={status === "loading"}
      disabled={!count}
      onClick={proceed}
    >
      Proceed to Pay
    </LoadingButton>
  )
}
