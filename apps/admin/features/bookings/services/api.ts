import type { PaginatedResponse } from "@vaad/types"

import { apiClient } from "@/lib/api"

import type {
  BookingCancellationReasonOption,
  BookingChart,
  BookingDetails,
  BookingParams,
  BookingPeriod,
  BookingRow,
  BookingStats,
  BookingStatus,
  CampaignDeploymentAction,
  CampaignReport,
  CancelBookingInput,
  CompleteCampaignDeploymentResponse,
} from "../types"
import { bookingEndpoints } from "./endpoints"

export async function getBookings(params: BookingParams) {
  return (
    await apiClient.get<PaginatedResponse<BookingRow>>(
      bookingEndpoints.bookings,
      { params }
    )
  ).data
}
export async function getBookingStats() {
  return (await apiClient.get<BookingStats>(bookingEndpoints.stats)).data
}
export async function getBookingChart(period: BookingPeriod) {
  return (
    await apiClient.get<BookingChart>(bookingEndpoints.chart, {
      params: { period },
    })
  ).data
}
export async function updateBookingStatus(id: string, status: BookingStatus) {
  return (
    await apiClient.patch<{ status: BookingStatus }>(
      bookingEndpoints.status(id),
      { status }
    )
  ).data
}

export async function getBookingCancellationReasons() {
  return (
    await apiClient.get<BookingCancellationReasonOption[]>(
      bookingEndpoints.cancellationReasons
    )
  ).data
}

export async function cancelBooking(id: string, input: CancelBookingInput) {
  return (
    await apiClient.patch<BookingDetails>(bookingEndpoints.cancel(id), input)
  ).data
}

export async function getBookingDetails(id: string) {
  return (await apiClient.get<BookingDetails>(bookingEndpoints.detail(id))).data
}

export async function getCampaignReport(id: string) {
  return (await apiClient.get<CampaignReport>(bookingEndpoints.report(id))).data
}

export async function addCampaignImages(
  id: string,
  input: { images: string[]; note?: string }
) {
  return (
    await apiClient.post<CampaignReport>(
      bookingEndpoints.reportImages(id),
      input
    )
  ).data
}

export async function deleteCampaignImage(id: string, imageId: string) {
  return (
    await apiClient.delete<CampaignReport>(
      bookingEndpoints.reportImage(id, imageId)
    )
  ).data
}

export async function updateCampaignDeploymentStatus(
  id: string,
  deploymentStatus: CampaignDeploymentAction
) {
  return (
    await apiClient.patch(bookingEndpoints.deploymentStatus(id), {
      deploymentStatus,
    })
  ).data
}

export async function completeCampaignDeployment(id: string) {
  return (
    await apiClient.post<CompleteCampaignDeploymentResponse>(
      bookingEndpoints.completeDeployment(id)
    )
  ).data
}
