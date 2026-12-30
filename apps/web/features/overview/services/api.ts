import { apiClient } from "@/lib/api"

import type {
  CustomerActiveCampaignList,
  CustomerDashboardActivityList,
  CustomerDashboardStats,
  CustomerUpcomingExpiration,
  OutstandingPayment,
} from "../types"
import { customerOverviewEndpoints } from "./endpoints"

export async function getCustomerDashboardStats() {
  return (
    await apiClient.get<CustomerDashboardStats>(customerOverviewEndpoints.stats)
  ).data
}

export async function getOutstandingPayment() {
  return (
    await apiClient.get<{ outstandingPayment: OutstandingPayment | null }>(
      customerOverviewEndpoints.outstandingPayment
    )
  ).data.outstandingPayment
}

export async function getActiveCampaigns(page = 1, limit = 2) {
  return (
    await apiClient.get<CustomerActiveCampaignList>(
      customerOverviewEndpoints.activeCampaigns,
      { params: { page, limit } }
    )
  ).data
}

export async function getRecentDashboardActivity(page = 1, limit = 4) {
  return (
    await apiClient.get<CustomerDashboardActivityList>(
      customerOverviewEndpoints.activities,
      { params: { page, limit } }
    )
  ).data
}

export async function getUpcomingCampaignExpiration() {
  return (
    await apiClient.get<{
      upcomingExpiration: CustomerUpcomingExpiration | null
    }>(customerOverviewEndpoints.upcomingExpiration)
  ).data.upcomingExpiration
}
