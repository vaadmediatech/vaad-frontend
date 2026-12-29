import type { StatusDefinition } from "@vaad/ui/components/status-badge"

import type { CustomerBookingStatus, CustomerPaymentStatus } from "../../types"

export const bookingStatusOptions: {
  value: CustomerBookingStatus
  label: string
}[] = [
  { value: "PENDING", label: "Pending" },
  { value: "CHECKING", label: "Checking" },
  { value: "RESERVED", label: "Reserved" },
  { value: "CONFIRMED", label: "Confirmed" },
  { value: "CANCELLED", label: "Cancelled" },
]

export const paymentStatusOptions: {
  value: CustomerPaymentStatus
  label: string
}[] = [
  { value: "PAID", label: "Paid" },
  { value: "AWAITING_PAYMENT", label: "Awaiting payment" },
  { value: "REFUNDED", label: "Refunded" },
]

export const bookingStatusDefinitions = {
  PENDING: { label: "Pending", tone: "warning" },
  CHECKING: { label: "Checking", tone: "info" },
  RESERVED: { label: "Reserved", tone: "neutral" },
  CONFIRMED: { label: "Confirmed", tone: "success" },
  CANCELLED: { label: "Cancelled", tone: "danger" },
} satisfies Record<CustomerBookingStatus, StatusDefinition>

export const paymentStatusDefinitions = {
  PAID: { label: "Paid", tone: "success" },
  AWAITING_PAYMENT: { label: "Awaiting payment", tone: "warning" },
  REFUNDED: { label: "Refunded", tone: "neutral" },
} satisfies Record<CustomerPaymentStatus, StatusDefinition>
