import type { StatusDefinition } from "@vaad/ui/components/status-badge"

import type { BookingStatus, PaymentStatus } from "../types"

export const bookingStatuses: { value: BookingStatus; label: string }[] = [
  { value: "PENDING", label: "Pending" },
  { value: "CHECKING", label: "Checking" },
  { value: "RESERVED", label: "Reserved" },
  { value: "CONFIRMED", label: "Confirmed" },
  { value: "CANCELLED", label: "Cancelled" },
]

export const bookingStatusDefinitions = {
  PENDING: { label: "Pending", tone: "warning" },
  CHECKING: { label: "Checking", tone: "info" },
  RESERVED: { label: "Reserved", tone: "neutral" },
  CONFIRMED: { label: "Confirmed", tone: "success" },
  CANCELLED: { label: "Cancelled", tone: "danger" },
} satisfies Record<BookingStatus, StatusDefinition>

export function getEditableBookingStatuses(
  status: BookingStatus,
  paymentStatus?: PaymentStatus
) {
  if (status === "CANCELLED" || status === "CONFIRMED") return []
  return bookingStatuses.filter(
    (option) =>
      option.value !== "CANCELLED" &&
      !(option.value === "CONFIRMED" && paymentStatus === "AWAITING_PAYMENT")
  )
}
