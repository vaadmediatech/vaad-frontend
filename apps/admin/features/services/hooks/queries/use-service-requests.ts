"use client"

import { useQuery } from "@tanstack/react-query"

import { serviceRequestKeys } from "../../constants/queries"
import {
  getServiceRequestDetails,
  getServiceRequests,
  getServiceRequestStats,
} from "../../services/api"
import type { ServiceRequestParams } from "../../types"

export function useServiceRequests(params: ServiceRequestParams) {
  return useQuery({
    queryKey: serviceRequestKeys.list(params),
    queryFn: () => getServiceRequests(params),
  })
}

export function useServiceRequestStats() {
  return useQuery({
    queryKey: serviceRequestKeys.stats,
    queryFn: getServiceRequestStats,
  })
}

export function useServiceRequestDetails(id: string) {
  return useQuery({
    queryKey: serviceRequestKeys.detail(id),
    queryFn: () => getServiceRequestDetails(id),
    enabled: Boolean(id),
  })
}
