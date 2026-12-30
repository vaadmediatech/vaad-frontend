"use client"

import { useSession } from "@vaad/auth/client"
import { ManageCollapsible } from "@vaad/ui/components/manage-collapsible"
import { toast } from "@vaad/ui/components/notify"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import {
  ChartNoAxesColumnIncreasingIcon,
  ClipboardIcon,
  CreditCardIcon,
  NotebookTextIcon,
  ScanEyeIcon,
  XIcon,
} from "lucide-react"
import type { Route } from "next"
import { useRouter } from "next/navigation"

import { env } from "@/env"
import { PaymentButton } from "@/features/checkout/components/payment-button"
import { useResumePayment } from "@/features/checkout/hooks/mutations/use-checkout-mutations"
import { bookingStatusDefinitions } from "@/features/dashboard/bookings/constants/status"
import type { CustomerBookingDetails } from "@/features/dashboard/bookings/types"

export function BookingManagePanel({
  booking,
  onCancel,
}: {
  booking: CustomerBookingDetails
  onCancel: () => void
}) {
  const router = useRouter()
  const { data: session } = useSession()
  const userId = session?.user?.id ?? ""
  const resumePayment = useResumePayment(userId, {
    redirectUrl: new URL(
      `/dashboard/bookings/${booking.bookingId}`,
      env.NEXT_PUBLIC_SITE_URL
    ).href,
    cancelUrl: new URL(
      `/dashboard/bookings/${booking.bookingId}`,
      env.NEXT_PUBLIC_SITE_URL
    ).href,
  })
  const canPay =
    booking.paymentStatus === "AWAITING_PAYMENT" &&
    booking.bookingStatus !== "CANCELLED" &&
    Boolean(booking.payment?.orderId && userId)

  return (
    <aside className="min-w-0 rounded-lg border border-(--color-divider) bg-card p-4">
      <div className="flex flex-col items-center gap-2">
        <h2 className="font-semibold">{booking.reference || "—"}</h2>
        <StatusBadge
          status={booking.bookingStatus}
          definitions={bookingStatusDefinitions}
        />
      </div>
      <div className="mt-4">
        <ManageCollapsible
          actions={[
            ...(booking.actions.canTrack
              ? [
                  {
                    id: "tracker",
                    label: "Track Campaign",
                    icon: <ScanEyeIcon />,
                    onSelect: () =>
                      router.push(
                        `/dashboard/bookings/${booking.bookingId}/tracker` as Route
                      ),
                  },
                ]
              : []),
            ...(booking.actions.canViewReport
              ? [
                  {
                    id: "report",
                    label: "Campaign Report",
                    icon: <ChartNoAxesColumnIncreasingIcon />,
                    onSelect: () =>
                      router.push(
                        `/dashboard/bookings/${booking.bookingId}/report` as Route
                      ),
                  },
                ]
              : []),
            ...(booking.actions.canRenew
              ? [
                  {
                    id: "renewal",
                    label: "Renew Campaign",
                    icon: <NotebookTextIcon />,
                    onSelect: () =>
                      router.push(
                        `/dashboard/bookings/${booking.bookingId}/renewal` as Route
                      ),
                  },
                ]
              : []),
            ...(booking.actions.canViewBoard
              ? [
                  {
                    id: "board",
                    label: "View Board",
                    icon: <ClipboardIcon />,
                    onSelect: () =>
                      router.push(
                        `/dashboard/bookings/${booking.bookingId}/board` as Route
                      ),
                  },
                ]
              : []),
            ...(canPay
              ? [
                  {
                    id: "payment",
                    label: "Complete payment",
                    icon: <CreditCardIcon />,
                    content: (
                      <PaymentButton
                        variant="ghost"
                        className="w-full justify-start"
                        pending={resumePayment.isPending}
                        loadingText="Initialiazing...."
                        onClick={() => {
                          const orderId = booking.payment?.orderId
                          if (!orderId) return
                          resumePayment.mutate(orderId, {
                            onError: () =>
                              toast.error(
                                "Could not start the payment. Please try again."
                              ),
                          })
                        }}
                      >
                        <span className="flex items-center gap-3">
                          <span className="text-primary [&_svg]:size-5">
                            <CreditCardIcon />
                          </span>
                          Complete payment
                        </span>
                      </PaymentButton>
                    ),
                  },
                ]
              : []),
            ...(booking.actions.canCancel
              ? [
                  {
                    id: "cancel",
                    label: "Cancel booking",
                    icon: <XIcon />,
                    onSelect: onCancel,
                  },
                ]
              : []),
          ]}
        />
      </div>
    </aside>
  )
}
