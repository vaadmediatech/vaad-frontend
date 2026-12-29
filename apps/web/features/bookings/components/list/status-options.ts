import {
  bookingStatusDefinitions,
  paymentStatusDefinitions,
} from "../../constants/status"
import type { CustomerBookingStatus, CustomerPaymentStatus } from "../../types"

export { bookingStatusDefinitions, paymentStatusDefinitions }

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
