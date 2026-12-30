import type { CustomerBookingDetails } from "../types"

export function getBookingCallout(
  booking: Pick<CustomerBookingDetails, "bookingStatus">
) {
  if (booking.bookingStatus === "CANCELLED") {
    return {
      variant: "destructive" as const,
      title: "This booking has been cancelled",
      text: "This booking is no longer active. See the cancellation information below for more details.",
    }
  }
  if (booking.bookingStatus === "CONFIRMED") {
    return {
      variant: "success" as const,
      title: "Your booking is confirmed",
      text: "Your campaign details and deployment updates will appear here.",
    }
  }
  if (booking.bookingStatus === "RESERVED") {
    return {
      variant: "accent" as const,
      title: "Your booking is on reserve",
      text: "The billboard is reserved while availability is reviewed. We’ll notify you when there’s an update.",
    }
  }
  if (booking.bookingStatus === "CHECKING") {
    return {
      variant: "info" as const,
      title: "Your booking is being checked",
      text: "The Media Partner is reviewing your booking request and billboard availability.",
    }
  }
  return {
    variant: "warning" as const,
    title: "Your booking request has been submitted!",
    text: "Your request is waiting for the Media Partner to review and confirm the billboard’s availability.",
  }
}
