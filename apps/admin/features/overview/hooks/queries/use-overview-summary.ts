"use client"

import { useQuery } from "@tanstack/react-query"

import { overviewKeys } from "../../constants/queries"
import { getOverviewSummary } from "../../services/api"

export function useOverviewSummary() {
  return useQuery({
    queryKey: overviewKeys.summary,
    queryFn: getOverviewSummary,
  })
}
