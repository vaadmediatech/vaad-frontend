"use client"

import { useQuery } from "@tanstack/react-query"

import { overviewKeys } from "@/features/overview/constants/queries"
import { getOverviewActivities } from "@/features/overview/services/api"
import type { ActivityParams } from "@/features/overview/types"

export function useOverviewActivities(params: ActivityParams) {
  return useQuery({
    queryKey: overviewKeys.activities(params),
    queryFn: () => getOverviewActivities(params),
  })
}
