"use client"

import { ManageCollapsible } from "@vaad/ui/components/manage-collapsible"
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

import { bookingStatusDefinitions } from "@/features/bookings/constants/status"
import type { CustomerBookingDetails } from "@/features/bookings/types"

export function BookingManagePanel({
  booking,
  onCancel,
}: {
  booking: CustomerBookingDetails
  onCancel: () => void
}) {
  const router = useRouter()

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
            ...(booking.actions.canPay
              ? [
                  {
                    id: "payment",
                    label: "Complete payment",
                    icon: <CreditCardIcon />,
                    onSelect: () =>
                      router.push(
                        `/checkout/orders/${booking.payment?.orderId ?? booking.bookingId}` as Route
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
