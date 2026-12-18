"use client"

import { useQuery } from "@tanstack/react-query"

import { overviewKeys } from "../../constants/queries"
import { getOverviewActivities } from "../../services/api"
import type { ActivityParams } from "../../types"

export function useOverviewActivities(params: ActivityParams) {
  return useQuery({
    queryKey: overviewKeys.activities(params),
    queryFn: () => getOverviewActivities(params),
  })
}
