"use client"

import { isNotFoundError } from "@vaad/api-client"
import { ConfirmDialog } from "@vaad/ui/components/confirm-dialog"
import { DashboardPageHeader } from "@vaad/ui/components/dashboard"
import { Loading } from "@vaad/ui/components/loading"
import { toast } from "@vaad/ui/components/notify"
import { SectionError } from "@vaad/ui/components/section-error"
import { useState } from "react"

import { dashboardRoutes } from "@/constants/dashboard-navigation"
import { useCancelCustomerBooking } from "@/features/dashboard/bookings/hooks/mutations/use-customer-booking-actions"
import {
  useCustomerBooking,
  useCustomerCancellationReasons,
} from "@/features/dashboard/bookings/hooks/queries/use-customer-bookings"
import type { CustomerCancellationReason } from "@/features/dashboard/bookings/types"

import { BookingInformation } from "./booking-information"
import { BookingManagePanel } from "./booking-manage-panel"
import { BookingStatusCallout } from "./booking-status-callout"

export function DashboardBookingDetail({ orderId }: { orderId: string }) {
  const booking = useCustomerBooking(orderId)
  const [cancelOpen, setCancelOpen] = useState(false)
  const reasons = useCustomerCancellationReasons(cancelOpen)
  const cancel = useCancelCustomerBooking(orderId)

  if (booking.isPending)
    return (
      <div className="space-y-6">
        <DashboardPageHeader
          title="Booking details"
          backHref={dashboardRoutes.bookings}
          backLabel="Back to bookings"
        />
        <Loading
          variant="spinner"
          className="min-h-120"
          label="Loading booking details…"
        />
      </div>
    )

  if (booking.isError)
    return (
      <div className="space-y-6">
        <DashboardPageHeader
          title="Booking details"
          backHref={dashboardRoutes.bookings}
          backLabel="Back to bookings"
        />
        <SectionError
          isNotFound={isNotFoundError(booking.error)}
          entityName="Booking"
          backHref={dashboardRoutes.bookings}
          backLabel="Back to bookings"
          onRetry={() => void booking.refetch()}
        />
      </div>
    )

  const data = booking.data

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Booking details"
        backHref={dashboardRoutes.bookings}
        backLabel="Back to bookings"
      />
      <div className="grid min-w-0 items-stretch gap-4 lg:grid-cols-[minmax(12rem,0.8fr)_minmax(0,3.2fr)]">
        <BookingManagePanel
          booking={data}
          onCancel={() => setCancelOpen(true)}
        />
        <div className="flex min-w-0 flex-col gap-4">
          <BookingStatusCallout booking={data} />
          <BookingInformation booking={data} />
        </div>
      </div>
      <ConfirmDialog
        open={cancelOpen}
        onOpenChange={setCancelOpen}
        title="Cancel booking"
        description={
          reasons.isPending
            ? "Loading cancellation reasons…"
            : reasons.isError
              ? `Cancellation reasons could not be loaded: ${reasons.error.message}`
              : "Select a reason for cancelling this booking. This action cannot be undone."
        }
        confirmLabel="Cancel booking"
        reason={{
          label: "Reason for cancellation",
          options:
            reasons.data
              ?.filter((reason) => !reason.needsNote)
              .map((reason) => ({
                value: reason.value,
                label: reason.label,
              })) ?? [],
          required: true,
          customReasonValue: reasons.data?.find((reason) => reason.needsNote)
            ?.value,
        }}
        onConfirm={async ({ reasonValue, note }) => {
          if (!reasonValue) return
          const reason = reasons.data?.find(
            (option) => option.value === reasonValue
          )
          if (
            reason?.needsNote &&
            (!note?.trim() || note.trim().length > 500)
          ) {
            toast.error("Enter a reason up to 500 characters.")
            throw new Error("Invalid cancellation note")
          }
          await cancel.mutateAsync({
            reason: reasonValue as CustomerCancellationReason,
            ...(note ? { note } : {}),
          })
          toast.success("Booking cancelled")
        }}
      />
    </div>
  )
}
