"use client"

import { Button } from "@vaad/ui/components/button"
import { Loading } from "@vaad/ui/components/loading"
import Link from "next/link"

import {
  useCheckoutOrder,
  useSavedOrders,
} from "../hooks/queries/use-checkout-queries"
import { money, orderRows } from "../utils/format"
import { BookingDetailsLoading } from "./booking-details-loading"
import { BookingSummary, PaymentBreakdown } from "./booking-summary"
import { CheckoutGuard } from "./checkout-guard"
import { OrderConfirmation } from "./order-confirmation"
import { PaymentStatus } from "./payment-status"

export function SavedBookingScreen({
  id,
  paymentReference,
}: {
  id: string
  paymentReference?: string
}) {
  return (
    <CheckoutGuard loadingFallback={<BookingDetailsLoading />}>
      {(userId) => (
        <OrderConfirmation
          id={id}
          paymentReference={paymentReference}
          userId={userId}
        />
      )}
    </CheckoutGuard>
  )
}

export function PaymentScreen({ reference }: { reference?: string }) {
  return (
    <CheckoutGuard>
      {(userId) => <PaymentStatus reference={reference} userId={userId} />}
    </CheckoutGuard>
  )
}

export function DashboardBookings({ orderId }: { orderId?: string }) {
  return (
    <CheckoutGuard>
      {(userId) => (
        <BookingsContent key={userId} userId={userId} orderId={orderId} />
      )}
    </CheckoutGuard>
  )
}

function BookingsContent({
  userId,
  orderId,
}: {
  userId: string
  orderId?: string
}) {
  const saved = useSavedOrders(userId)
  const detail = useCheckoutOrder(userId, orderId)
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-3xl font-semibold">My bookings</h1>
      {orderId &&
        (detail.isPending ? (
          <Loading label="Loading booking…" />
        ) : detail.isError ? (
          <p role="alert">{detail.error.message}</p>
        ) : (
          <div className="space-y-4">
            <BookingSummary rows={orderRows(detail.data)} />
            <PaymentBreakdown
              subtotal={detail.data.subtotal}
              serviceFee={detail.data.serviceFee}
              vat={detail.data.vat}
              total={detail.data.totalAmount}
            />
            <p className="text-sm text-muted-foreground">
              Status: {detail.data.status}
            </p>
          </div>
        ))}
      <h2 className="text-xl font-semibold">Saved bookings</h2>
      {saved.isPending ? (
        <Loading label="Loading saved bookings…" />
      ) : saved.isError ? (
        <p role="alert">{saved.error.message}</p>
      ) : !saved.data.length ? (
        <p className="text-muted-foreground">You have no saved bookings.</p>
      ) : (
        saved.data.map((order) => (
          <div
            key={order._id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border p-4"
          >
            <div>
              <p className="font-medium">{order.brandName}</p>
              <p className="text-sm text-muted-foreground">
                {order.bookings.length} boards · {money(order.totalAmount)}
              </p>
            </div>
            <Button
              variant="outline-primary"
              render={<Link href={`/dashboard/bookings/${order._id}`} />}
            >
              View booking
            </Button>
          </div>
        ))
      )}
    </div>
  )
}
