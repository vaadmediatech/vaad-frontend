"use client"

import { useQuery } from "@tanstack/react-query"

import { overviewKeys } from "@/features/overview/constants/queries"
import { getBookingOverview } from "@/features/overview/services/api"

export function useBookingOverview() {
  return useQuery({
    queryKey: overviewKeys.bookings,
    queryFn: getBookingOverview,
  })
}
