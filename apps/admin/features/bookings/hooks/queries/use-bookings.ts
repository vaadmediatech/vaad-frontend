"use client"

import { useQuery } from "@tanstack/react-query"

import { bookingKeys } from "../../constants/queries"
import {
  getBookingChart,
  getBookingDetails,
  getBookings,
  getBookingStats,
} from "../../services/api"
import type { BookingParams, BookingPeriod } from "../../types"

export function useBookings(params: BookingParams) {
  return useQuery({
    queryKey: bookingKeys.list(params),
    queryFn: () => getBookings(params),
  })
}
export function useBookingStats() {
  return useQuery({ queryKey: bookingKeys.stats, queryFn: getBookingStats })
}
export function useBookingChart(period: BookingPeriod) {
  return useQuery({
    queryKey: bookingKeys.chart(period),
    queryFn: () => getBookingChart(period),
  })
}

export function useBookingDetails(id: string) {
  return useQuery({
    queryKey: bookingKeys.detail(id),
    queryFn: () => getBookingDetails(id),
    enabled: !!id,
  })
}
