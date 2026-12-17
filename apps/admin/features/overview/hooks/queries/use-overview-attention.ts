"use client"

import { useQuery } from "@tanstack/react-query"

import { overviewKeys } from "../../constants/queries"
import { getOverviewAttention } from "../../services/api"

export function useOverviewAttention() {
  return useQuery({
    queryKey: overviewKeys.attention,
    queryFn: getOverviewAttention,
  })
}
