"use client"

import { Button } from "@vaad/ui/components/button"
import Image from "next/image"
import Link from "next/link"
import { useEffect } from "react"

import pendingImage from "@/assets/images/payment-pending.svg"
import successfulImage from "@/assets/images/payment-successful.svg"
import { env } from "@/env"

import { useResumePayment } from "../hooks/mutations/use-checkout-mutations"
import {
  useCheckoutOrder,
  usePaymentVerification,
} from "../hooks/queries/use-checkout-queries"
import { useCheckoutDraft } from "../store/checkout-draft"
import { orderRows } from "../utils/format"
import { BookingDetailsLoading } from "./booking-details-loading"
import { BookingSummary, PaymentBreakdown } from "./booking-summary"
import { CheckoutHero } from "./checkout-hero"
import { CheckoutLayout } from "./checkout-layout"
import { OrderArtwork } from "./order-artwork"
import { PaymentButton } from "./payment-button"

export function OrderConfirmation({
  id,
  paid = false,
  paymentReference,
  userId,
}: {
  id: string
  paid?: boolean
  paymentReference?: string
  userId: string
}) {
  const order = useCheckoutOrder(userId, id)
  const payment = usePaymentVerification(userId, paymentReference)
  const clear = useCheckoutDraft((state) => state.clear)
  const pendingOrder = useCheckoutDraft((state) =>
    userId ? state.pendingOrders[userId] : undefined
  )
  const verifiedPaid =
    payment.data?.status === "PAID" && payment.data.orderId === id
  const confirmed =
    paid ||
    verifiedPaid ||
    ["PAID", "CONFIRMED"].includes(order.data?.status ?? "")
  useEffect(() => {
    if (confirmed && userId && pendingOrder === id) clear(userId)
  }, [confirmed, userId, pendingOrder, id, clear])
  const pay = useResumePayment(userId, {
    redirectUrl: new URL("/checkout/payment", env.NEXT_PUBLIC_SITE_URL).href,
    cancelUrl: new URL(`/checkout/orders/${id}`, env.NEXT_PUBLIC_SITE_URL).href,
  })
  if (order.isPending || (paymentReference && payment.isPending))
    return <BookingDetailsLoading />
  if (order.isError) return <p role="alert">{order.error.message}</p>

  const data = order.data
  const paymentInProgress = payment.data?.status === "PENDING"
  const canPay = !confirmed && !paymentInProgress && data.status === "PENDING"
  return (
    <>
      <CheckoutHero
        title={confirmed ? "Booking Confirmed" : "Almost There!"}
        description={
          confirmed
            ? "Your campaign is on its way."
            : "Complete payment to secure your booking."
        }
      />
      <CheckoutLayout
        title={confirmed ? "Booking confirmed" : "Booking pending"}
      >
        <div className="mx-auto max-w-2xl space-y-8">
          <StatusHeading paid={confirmed} />
          <div className="space-y-5 rounded-xl bg-muted/40 p-5 sm:p-8">
            <BookingSummary rows={orderRows(data)} />
            <PaymentBreakdown
              subtotal={data.subtotal}
              serviceFee={data.serviceFee}
              vat={data.vat}
              total={data.totalAmount}
            />
            <dl className="divide-y divide-border text-sm">
              {[
                ["Brand name", data.brandName],
                ["Industry", data.industry],
                ["Campaign objective", data.campaignObjective],
              ].map(([label, value]) =>
                value ? (
                  <div key={label} className="flex justify-between gap-4 py-3">
                    <dt className="font-medium">{label}</dt>
                    <dd className="text-right text-muted-foreground">
                      {value}
                    </dd>
                  </div>
                ) : null
              )}
            </dl>
            {data.additionalInfo && (
              <section className="space-y-2">
                <h2 className="text-sm font-medium">Additional Information</h2>
                <p className="rounded-md border border-primary p-3 text-sm whitespace-pre-wrap">
                  {data.additionalInfo}
                </p>
              </section>
            )}
            <OrderArtwork files={data.documents} />
            <div className="grid gap-3 sm:grid-cols-2">
              {confirmed ? (
                <>
                  <Button
                    variant="outline-primary"
                    render={<Link href="/#billboards" />}
                  >
                    Book another campaign
                  </Button>
                  <Button
                    render={<Link href={`/dashboard/bookings?order=${id}`} />}
                  >
                    View booked boards
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    variant="outline-primary"
                    render={<Link href="/#billboards" />}
                  >
                    Continue booking
                  </Button>
                  {canPay && (
                    <PaymentButton
                      pending={pay.isPending}
                      loadingText="Starting payment…"
                      onClick={() => pay.mutate(id)}
                    >
                      Resume &amp; Pay
                    </PaymentButton>
                  )}
                </>
              )}
            </div>
            {pay.isError && (
              <p role="alert" className="text-sm text-destructive">
                {pay.error.message}
              </p>
            )}
          </div>
        </div>
      </CheckoutLayout>
    </>
  )
}

function StatusHeading({ paid }: { paid: boolean }) {
  return (
    <div className="space-y-4 text-center">
      <Image
        src={paid ? successfulImage : pendingImage}
        alt=""
        width={128}
        height={128}
        className="mx-auto"
      />
      <h1 className="text-2xl font-semibold">
        {paid
          ? "Your billboard campaign has been successfully booked"
          : "Your booking has been saved!"}
      </h1>
      <p className="text-muted-foreground">
        {paid
          ? "You can view your booked boards in your dashboard."
          : "Payment is required to secure the booking. Availability will be checked again when you pay."}
      </p>
    </div>
  )
}
