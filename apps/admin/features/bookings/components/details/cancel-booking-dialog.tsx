"use client"

import { ConfirmDialog } from "@vaad/ui/components/confirm-dialog"
import { Dialog, DialogContent, DialogTitle } from "@vaad/ui/components/dialog"
import { Loading } from "@vaad/ui/components/loading"
import { SectionError } from "@vaad/ui/components/section-error"
import { XIcon } from "lucide-react"

import { useCancelBooking } from "@/features/bookings/hooks/mutations/use-cancel-booking"
import { useBookingCancellationReasons } from "@/features/bookings/hooks/queries/use-bookings"
import type { BookingCancellationReason } from "@/features/bookings/types"

export function CancelBookingDialog({
  id,
  open,
  onOpenChange,
}: {
  id: string
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const reasons = useBookingCancellationReasons(open)
  const mutation = useCancelBooking(id)

  if (!reasons.data) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent>
          <DialogTitle>Cancel booking?</DialogTitle>
          {reasons.isError ? (
            <SectionError onRetry={() => void reasons.refetch()} />
          ) : (
            <Loading variant="spinner" label="Loading cancellation reasons…" />
          )}
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Cancel booking?"
      description="Cancelling releases the board for new bookings. This action is final and does not refund any payment."
      icon={<XIcon />}
      confirmLabel="Cancel booking"
      reason={{
        label: "Reason for cancellation",
        options: reasons.data
          .filter((reason) => !reason.needsNote && reason.value !== "CUSTOM")
          .map(({ value, label }) => ({ value, label })),
        required: true,
        customReasonValue: "CUSTOM",
        customLabel: "Custom (specify)",
      }}
      onConfirm={async ({ reasonValue, note }) => {
        if (!reasonValue) throw new Error("A cancellation reason is required.")
        await mutation.mutateAsync({
          reason: reasonValue as BookingCancellationReason,
          ...(note ? { note } : {}),
        })
      }}
    />
  )
}
