"use client"

import { useSession } from "@vaad/auth/client"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { useRouter } from "next/navigation"

import { isBookingDateInPast } from "@/components/booking/date"

import { useCartStore } from "../store/cart-store"

export function ProceedToCheckout() {
  const router = useRouter()
  const { status } = useSession()
  const items = useCartStore((state) => state.items)
  const hasExpiredDate = items.some(
    (item) => item.startDate && isBookingDateInPast(item.startDate)
  )
  function proceed() {
    router.push(
      status === "authenticated" ? "/checkout" : "/auth/login?next=%2Fcheckout"
    )
  }
  return (
    <LoadingButton
      pending={status === "loading"}
      disabled={!items.length || hasExpiredDate}
      onClick={proceed}
    >
      Proceed to Pay
    </LoadingButton>
  )
}
