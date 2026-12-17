import type { PaginatedResponse } from "@vaad/types"

import { apiClient } from "@/lib/api"

import { overviewEndpoints } from "../constants"
import type {
  Activity,
  ActivityParams,
  BookingOverview,
  CampaignDeployment,
  OverviewAttention,
  OverviewSummary,
} from "../types"

export async function getOverviewSummary() {
  const { data } = await apiClient.get<OverviewSummary>(
    overviewEndpoints.summary
  )
  return data
}
export async function getBookingOverview() {
  const { data } = await apiClient.get<BookingOverview>(
    overviewEndpoints.bookings
  )
  return data
}
export async function getOverviewAttention() {
  const { data } = await apiClient.get<OverviewAttention>(
    overviewEndpoints.attention
  )
  return data
}
export async function getCampaignDeployments() {
  const { data } = await apiClient.get<PaginatedResponse<CampaignDeployment>>(
    overviewEndpoints.deployments,
    { params: { page: 1, limit: 6 } }
  )
  return data
}
export async function getOverviewActivities(params: ActivityParams) {
  const { data } = await apiClient.get<PaginatedResponse<Activity>>(
    overviewEndpoints.activities,
    { params }
  )
  return data
}
