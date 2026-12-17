"use client"

import { useQuery } from "@tanstack/react-query"

import { overviewKeys } from "../../constants/queries"
import { getBookingOverview } from "../../services/api"

export function useBookingOverview() {
  return useQuery({
    queryKey: overviewKeys.bookings,
    queryFn: getBookingOverview,
  })
}
