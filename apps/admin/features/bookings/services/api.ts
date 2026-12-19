import type { PaginatedResponse } from "@vaad/types"

import { apiClient } from "@/lib/api"

import type {
  BookingChart,
  BookingDetails,
  BookingParams,
  BookingPeriod,
  BookingRow,
  BookingStats,
  BookingStatus,
} from "../types"
import { bookingEndpoints } from "./endpoints"

export async function getBookings(params: BookingParams) {
  return (
    await apiClient.get<PaginatedResponse<BookingRow>>(
      bookingEndpoints.bookings,
      { params }
    )
  ).data
}
export async function getBookingStats() {
  return (await apiClient.get<BookingStats>(bookingEndpoints.stats)).data
}
export async function getBookingChart(period: BookingPeriod) {
  return (
    await apiClient.get<BookingChart>(bookingEndpoints.chart, {
      params: { period },
    })
  ).data
}
export async function updateBookingStatus(id: string, status: BookingStatus) {
  return (
    await apiClient.patch<{ status: BookingStatus }>(
      bookingEndpoints.status(id),
      { status }
    )
  ).data
}

export async function getBookingDetails(id: string) {
  return (await apiClient.get<BookingDetails>(bookingEndpoints.detail(id))).data
}
