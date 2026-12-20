"use client"

import { ConfirmDialog } from "@vaad/ui/components/confirm-dialog"
import { XIcon } from "lucide-react"

import { useUpdateBookingStatus } from "@/features/bookings/hooks/mutations/use-update-booking-status"

export function CancelBookingDialog({
  id,
  open,
  onOpenChange,
}: {
  id: string
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const mutation = useUpdateBookingStatus(id)
  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Cancel booking?"
      description="Are you sure you want to cancel this booking? This action will release the board for new bookings. The cancellation reason is currently for reference only and will not be saved."
      icon={<XIcon />}
      confirmLabel="Cancel booking"
      reason={{
        label: "Reason for cancellation",
        options: [
          {
            value: "Customer requested cancellation",
            label: "Customer requested cancellation",
          },
          { value: "Board unavailable", label: "Board unavailable" },
          { value: "Payment issue", label: "Payment issue" },
          { value: "Booking error", label: "Booking error" },
        ],
        required: true,
      }}
      onConfirm={async () => {
        await mutation.mutateAsync("CANCELLED")
      }}
    />
  )
}
