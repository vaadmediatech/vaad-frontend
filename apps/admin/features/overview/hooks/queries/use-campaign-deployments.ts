"use client"

import { useQuery } from "@tanstack/react-query"

import { overviewKeys } from "../../constants/queries"
import { getCampaignDeployments } from "../../services/api"

export function useCampaignDeployments() {
  return useQuery({
    queryKey: overviewKeys.deployments,
    queryFn: getCampaignDeployments,
  })
}
