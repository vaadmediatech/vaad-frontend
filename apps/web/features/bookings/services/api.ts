import type { PaginatedResponse } from "@vaad/types"

import { apiClient } from "@/lib/api"

import {
  customerCancelBookingSchema,
  customerRenewalRequestSchema,
} from "../schemas/booking-actions"
import type {
  CustomerBookingDetails,
  CustomerBookingParams,
  CustomerBookingRow,
  CustomerBookingStats,
  CustomerCampaignReport,
  CustomerCampaignTracker,
  CustomerCancelBookingInput,
  CustomerCancellationReasonOption,
  CustomerRenewalEstimate,
  CustomerRenewalRequest,
  CustomerRenewalRequestResult,
} from "../types"
import { customerBookingEndpoints } from "./endpoints"

export async function getCustomerBookingStats() {
  const { data } = await apiClient.get<CustomerBookingStats>(
    customerBookingEndpoints.stats
  )
  return data
}

export async function getCustomerBookings(params: CustomerBookingParams) {
  const { data } = await apiClient.get<PaginatedResponse<CustomerBookingRow>>(
    customerBookingEndpoints.list,
    { params }
  )
  return data
}

export async function getCustomerBooking(id: string) {
  const { data } = await apiClient.get<CustomerBookingDetails>(
    customerBookingEndpoints.detail(id)
  )
  return data
}

export async function getCustomerBookingTracker(id: string) {
  const { data } = await apiClient.get<CustomerCampaignTracker>(
    customerBookingEndpoints.tracker(id)
  )
  return data
}

export async function getCustomerCampaignReport(id: string) {
  const { data } = await apiClient.get<CustomerCampaignReport>(
    customerBookingEndpoints.report(id)
  )
  return data
}

export async function getCustomerCancellationReasons() {
  const { data } = await apiClient.get<CustomerCancellationReasonOption[]>(
    customerBookingEndpoints.cancellationReasons
  )
  return data
}

export async function cancelCustomerBooking(
  id: string,
  input: CustomerCancelBookingInput
) {
  const body = customerCancelBookingSchema.parse(input)
  const { data } = await apiClient.patch<CustomerBookingDetails>(
    customerBookingEndpoints.cancel(id),
    body
  )
  return data
}

export async function getCustomerRenewalEstimate(
  id: string,
  durationInMonths: number
) {
  const request = customerRenewalRequestSchema.parse({ durationInMonths })
  const { data } = await apiClient.get<CustomerRenewalEstimate>(
    customerBookingEndpoints.renewal(id),
    { params: request }
  )
  return data
}

export async function submitCustomerRenewal(
  id: string,
  input: CustomerRenewalRequest
) {
  const body = customerRenewalRequestSchema.parse(input)
  const { data } = await apiClient.post<CustomerRenewalRequestResult>(
    customerBookingEndpoints.renewal(id),
    body
  )
  return data
}
