"use client"

import { useQuery } from "@tanstack/react-query"

import { bookingKeys } from "@/features/bookings/constants/queries"
import { getCampaignReport } from "@/features/bookings/services/api"

export function useCampaignReport(id: string) {
  return useQuery({
    queryKey: bookingKeys.report(id),
    queryFn: () => getCampaignReport(id),
    enabled: !!id,
  })
}
