export const activityCategories = [
  "all",
  "BOOKINGS_ORDERS",
  "PAYMENT",
  "BOARDS",
  "OTHER",
] as const
export const activityCategoryLabels = [
  "All activity",
  "Bookings & Orders",
  "Payment",
  "Boards",
  "Other activities",
]

export const activityTypes = [
  "NEW_BOOKING_ORDER",
  "BOOKING_CONFIRMED",
  "BOOKING_CANCELLED",
  "DEPLOYMENT_STATUS_CHANGED",
  "PAYMENT_RECEIVED",
  "PAYMENT_REFUNDED",
  "BILLBOARD_ADDED",
  "BILLBOARD_APPROVAL_CHANGED",
  "BILLBOARD_DELETED",
  "PARTNER_REGISTRATION_SUBMITTED",
  "PARTNER_VERIFICATION_CHANGED",
  "PARTNER_DETAILS_UPDATED",
  "PARTNER_SUSPENDED",
  "PARTNER_REACTIVATED",
  "PARTNER_DELETED",
  "CUSTOMER_DETAILS_UPDATED",
  "CUSTOMER_DEACTIVATED",
  "CUSTOMER_REACTIVATED",
  "CUSTOMER_DELETED",
  "CUSTOMER_NUDGED",
] as const

export const activityStatuses = [
  { value: "PENDING", label: "Pending" },
  { value: "CHECKING", label: "Checking" },
  { value: "RESERVED", label: "Reserved" },
  { value: "CONFIRMED", label: "Confirmed" },
  { value: "CANCELLED", label: "Cancelled" },
  { value: "AWAITING_DEPLOYMENT", label: "Awaiting deployment" },
  { value: "DISPATCH_TO_SITE", label: "Dispatch to site" },
  { value: "INSTALLATION_ONGOING", label: "Installation ongoing" },
  { value: "LIVE", label: "Live" },
  { value: "COMPLETED", label: "Completed" },
] as const
