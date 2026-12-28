"use client"

import { Button } from "@vaad/ui/components/button"
import { Loading } from "@vaad/ui/components/loading"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import type { Route } from "next"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

import { usePaymentVerification } from "../hooks/queries/use-checkout-queries"
import { useCheckoutDraft } from "../store/checkout-draft"
import { CheckoutHero } from "./checkout-hero"
import { CheckoutLayout } from "./checkout-layout"

export function PaymentStatus({
  reference,
  userId,
}: {
  reference?: string
  userId: string
}) {
  const router = useRouter()
  const clear = useCheckoutDraft((state) => state.clear)
  const pendingOrder = useCheckoutDraft((state) => state.pendingOrders[userId])
  const verification = usePaymentVerification(userId, reference)

  useEffect(() => {
    if (
      verification.data?.status === "PAID" &&
      verification.data.orderId === pendingOrder
    )
      clear(userId)
  }, [verification.data, pendingOrder, clear, userId])

  useEffect(() => {
    if (verification.data?.status === "PAID" && reference) {
      const orderUrl = `/checkout/orders/${verification.data.orderId}?reference=${encodeURIComponent(reference)}`
      router.replace(orderUrl as Route)
    }
  }, [reference, verification.data, router])

  if (!reference)
    return (
      <>
        <CheckoutHero
          title="Payment status"
          description="There’s no payment update to show here."
        />
        <CheckoutLayout title="Check your booking">
          <div className="mx-auto max-w-xl space-y-5 py-12 text-center">
            <p className="text-muted-foreground">
              If you just completed a payment, it may take a moment to update.
              Check your bookings or transactions for the latest status before
              trying again.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button render={<Link href="/dashboard/bookings" />}>
                View bookings
              </Button>
              <Button
                variant="outline-primary"
                render={<Link href="/dashboard/transactions" />}
              >
                View transactions
              </Button>
            </div>
          </div>
        </CheckoutLayout>
      </>
    )
  if (verification.isPending)
    return (
      <>
        <CheckoutHero
          title="Verifying Payment"
          description="We are confirming your transaction."
        />
        <CheckoutLayout title="Payment verification">
          <div className="space-y-3 py-16 text-center">
            <h1 className="text-2xl font-semibold">Verifying your payment</h1>
            <Loading label="Please wait while we confirm your transaction." />
          </div>
        </CheckoutLayout>
      </>
    )
  if (verification.isError)
    return (
      <div className="space-y-4 py-16 text-center">
        <h1 className="text-2xl font-semibold">
          We couldn’t verify your payment
        </h1>
        <p className="text-muted-foreground">
          Check again before starting another payment.
        </p>
        <LoadingButton
          pending={verification.isFetching}
          loadingText="Checking…"
          onClick={() => void verification.refetch()}
        >
          Check again
        </LoadingButton>
      </div>
    )
  if (verification.data.status === "PAID")
    return <Loading label="Opening your booking…" />
  const pending = verification.data.status === "PENDING"
  return (
    <div className="space-y-4 py-16 text-center">
      <h1 className="text-2xl font-semibold">
        {pending ? "Payment is still processing" : "Payment wasn’t completed"}
      </h1>
      <p className="text-muted-foreground">
        {pending
          ? "Please check again shortly. Your booking will update when payment is confirmed."
          : "You can return to your saved booking to try payment again."}
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {pending && (
          <LoadingButton
            pending={verification.isFetching}
            loadingText="Checking…"
            onClick={() => void verification.refetch()}
          >
            Check again
          </LoadingButton>
        )}
        <Button
          variant="outline-primary"
          render={
            <Link href={`/checkout/orders/${verification.data.orderId}`} />
          }
        >
          View booking
        </Button>
      </div>
    </div>
  )
}
