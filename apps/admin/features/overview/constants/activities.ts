import { campaignStatusDefinitions } from "@/constants/campaign-status"
import { bookingStatuses } from "@/features/bookings/constants/status"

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
  ...bookingStatuses,
  ...Object.entries(campaignStatusDefinitions).map(([value, { label }]) => ({
    value,
    label,
  })),
]
