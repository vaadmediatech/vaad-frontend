"use client"

import { useQuery } from "@tanstack/react-query"

import { overviewKeys } from "@/features/overview/constants/queries"
import { getCampaignDeployments } from "@/features/overview/services/api"

export function useCampaignDeployments() {
  return useQuery({
    queryKey: overviewKeys.deployments,
    queryFn: getCampaignDeployments,
  })
}
