"use client"

import { useQuery } from "@tanstack/react-query"

import { customerOverviewQueryKeys } from "../../constants/queries"
import {
  getActiveCampaigns,
  getCustomerDashboardStats,
  getOutstandingPayment,
  getRecentDashboardActivity,
  getUpcomingCampaignExpiration,
} from "../../services/api"

export function useCustomerDashboardStats(enabled: boolean) {
  return useQuery({
    queryKey: customerOverviewQueryKeys.stats(),
    queryFn: getCustomerDashboardStats,
    enabled,
  })
}

export function useOutstandingPayment(enabled: boolean) {
  return useQuery({
    queryKey: customerOverviewQueryKeys.outstandingPayment(),
    queryFn: getOutstandingPayment,
    enabled,
  })
}

export function useActiveCampaigns(enabled: boolean, page = 1, limit = 2) {
  return useQuery({
    queryKey: customerOverviewQueryKeys.activeCampaigns(page, limit),
    queryFn: () => getActiveCampaigns(page, limit),
    enabled,
  })
}

export function useRecentDashboardActivity(
  enabled: boolean,
  page = 1,
  limit = 4
) {
  return useQuery({
    queryKey: customerOverviewQueryKeys.activities(page, limit),
    queryFn: () => getRecentDashboardActivity(page, limit),
    enabled,
  })
}

export function useUpcomingCampaignExpiration(enabled: boolean) {
  return useQuery({
    queryKey: customerOverviewQueryKeys.upcomingExpiration(),
    queryFn: getUpcomingCampaignExpiration,
    enabled,
  })
}
