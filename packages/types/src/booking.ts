export type BookingStatus =
  "PENDING" | "CHECKING" | "RESERVED" | "CONFIRMED" | "CANCELLED"

export type DeploymentStatus =
  | "AWAITING_DEPLOYMENT"
  | "DISPATCH_TO_SITE"
  | "INSTALLATION_ONGOING"
  | "LIVE"
  | "COMPLETED"

export type BookingPaymentStatus = "PAID" | "AWAITING_PAYMENT" | "REFUNDED"

/** Booking identity and campaign dates used in booking and customer responses. */
export type BookingSchedule = {
  bookingId: string
  reference: string
  startDate: string
  endDate: string
}
