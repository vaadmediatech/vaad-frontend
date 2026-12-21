"use client"

import { useQuery } from "@tanstack/react-query"

import { overviewKeys } from "@/features/overview/constants/queries"
import { getOverviewSummary } from "@/features/overview/services/api"

export function useOverviewSummary() {
  return useQuery({
    queryKey: overviewKeys.summary,
    queryFn: getOverviewSummary,
  })
}
