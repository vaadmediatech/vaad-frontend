"use client"

import { useQuery } from "@tanstack/react-query"

import { customerOverviewQueryKeys } from "../../constants/queries"
import {
  getActiveCampaigns,
  getCustomerDashboardStats,
  getOutstandingPayment,
  getRecentDashboardActivity,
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

export function useActiveCampaigns(enabled: boolean) {
  return useQuery({
    queryKey: customerOverviewQueryKeys.activeCampaigns(),
    queryFn: getActiveCampaigns,
    enabled,
  })
}

export function useRecentDashboardActivity(enabled: boolean) {
  return useQuery({
    queryKey: customerOverviewQueryKeys.activities(),
    queryFn: getRecentDashboardActivity,
    enabled,
  })
}
