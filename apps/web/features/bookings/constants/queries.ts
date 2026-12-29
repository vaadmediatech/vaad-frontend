import type { CustomerBookingParams } from "../types"

export const customerBookingKeys = {
  all: ["customer-bookings"] as const,
  stats: ["customer-bookings", "stats"] as const,
  lists: ["customer-bookings", "list"] as const,
  list: (params: CustomerBookingParams) =>
    ["customer-bookings", "list", params] as const,
  detail: (id: string) => ["customer-bookings", "detail", id] as const,
  tracker: (id: string) => ["customer-bookings", "tracker", id] as const,
  report: (id: string) => ["customer-bookings", "report", id] as const,
  cancellationReasons: ["customer-bookings", "cancellation-reasons"] as const,
  renewalEstimate: (id: string, durationInMonths: number) =>
    ["customer-bookings", "renewal-estimate", id, durationInMonths] as const,
}
