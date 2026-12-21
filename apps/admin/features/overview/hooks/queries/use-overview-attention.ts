"use client"

import { useQuery } from "@tanstack/react-query"

import { overviewKeys } from "@/features/overview/constants/queries"
import { getOverviewAttention } from "@/features/overview/services/api"

export function useOverviewAttention() {
  return useQuery({
    queryKey: overviewKeys.attention,
    queryFn: getOverviewAttention,
  })
}
