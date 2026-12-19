import type { BookingParams, BookingPeriod } from "../types"

export const bookingKeys = {
  all: ["admin-bookings"] as const,
  list: (params: BookingParams) => ["admin-bookings", "list", params] as const,
  detail: (id: string) => ["admin-bookings", "detail", id] as const,
  stats: ["admin-bookings", "stats"] as const,
  chart: (period: BookingPeriod) =>
    ["admin-bookings", "chart", period] as const,
}
