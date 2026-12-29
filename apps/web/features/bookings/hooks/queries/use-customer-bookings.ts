"use client"

import { useQuery } from "@tanstack/react-query"

import { customerBookingKeys } from "../../constants/queries"
import {
  getCustomerBooking,
  getCustomerBookings,
  getCustomerBookingStats,
  getCustomerBookingTracker,
  getCustomerCampaignReport,
  getCustomerCancellationReasons,
  getCustomerRenewalEstimate,
} from "../../services/api"
import type { CustomerBookingParams } from "../../types"

export function useCustomerBookingStats() {
  return useQuery({
    queryKey: customerBookingKeys.stats,
    queryFn: getCustomerBookingStats,
  })
}

export function useCustomerBookings(params: CustomerBookingParams) {
  return useQuery({
    queryKey: customerBookingKeys.list(params),
    queryFn: () => getCustomerBookings(params),
  })
}

export function useCustomerBooking(id: string) {
  return useQuery({
    queryKey: customerBookingKeys.detail(id),
    queryFn: () => getCustomerBooking(id),
    enabled: Boolean(id),
  })
}

export function useCustomerBookingTracker(id: string, enabled = true) {
  return useQuery({
    queryKey: customerBookingKeys.tracker(id),
    queryFn: () => getCustomerBookingTracker(id),
    enabled: Boolean(id) && enabled,
  })
}

export function useCustomerCampaignReport(id: string, enabled = true) {
  return useQuery({
    queryKey: customerBookingKeys.report(id),
    queryFn: () => getCustomerCampaignReport(id),
    enabled: Boolean(id) && enabled,
  })
}

export function useCustomerCancellationReasons(enabled: boolean) {
  return useQuery({
    queryKey: customerBookingKeys.cancellationReasons,
    queryFn: getCustomerCancellationReasons,
    enabled,
  })
}

export function useCustomerRenewalEstimate(
  id: string,
  durationInMonths: number,
  enabled = true
) {
  return useQuery({
    queryKey: customerBookingKeys.renewalEstimate(id, durationInMonths),
    queryFn: () => getCustomerRenewalEstimate(id, durationInMonths),
    enabled: Boolean(id) && enabled && Number.isInteger(durationInMonths),
  })
}
