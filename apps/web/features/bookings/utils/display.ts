import type { CustomerBookingDetails } from "../types"

export function formatBookingFileSize(bytes: number) {
  if (bytes < 1_000_000) return `${(bytes / 1_000).toFixed(0)} KB`
  return `${(bytes / 1_000_000).toFixed(1)} MB`
}

export function getBookingCallout(booking: CustomerBookingDetails) {
  if (booking.bookingStatus === "CANCELLED") {
    return {
      variant: "destructive" as const,
      title: "This booking has been cancelled",
      text: "This booking is no longer active. See the cancellation information below for more details.",
    }
  }
  if (booking.bookingStatus === "CONFIRMED") {
    return {
      variant: "default" as const,
      title: "Your booking is confirmed",
      text: "Your campaign details and deployment updates will appear here.",
    }
  }
  if (booking.bookingStatus === "RESERVED") {
    return {
      variant: "default" as const,
      title: "Your booking is on reserve",
      text: "The billboard is reserved while availability is reviewed. We’ll notify you when there’s an update.",
    }
  }
  return {
    variant: "warning" as const,
    title: "Your booking request has been submitted!",
    text: "Your request is waiting for the Media Partner to review and confirm the billboard’s availability.",
  }
}
