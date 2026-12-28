import type { PaginatedResponse } from "@vaad/types"

import { apiClient } from "@/lib/api"

import type {
  ServiceRequestDetails,
  ServiceRequestParams,
  ServiceRequestRow,
  ServiceRequestStats,
} from "../types"
import { serviceEndpoints } from "./endpoints"

export async function getServiceRequests(params: ServiceRequestParams) {
  return (
    await apiClient.get<PaginatedResponse<ServiceRequestRow>>(
      serviceEndpoints.list,
      { params }
    )
  ).data
}

export async function getServiceRequestStats() {
  return (await apiClient.get<ServiceRequestStats>(serviceEndpoints.stats)).data
}

export async function getServiceRequestDetails(id: string) {
  return (
    await apiClient.get<ServiceRequestDetails>(serviceEndpoints.detail(id))
  ).data
}
