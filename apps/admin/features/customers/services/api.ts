import type { PaginatedResponse, PaginationParams } from "@vaad/types"

import { apiClient } from "@/lib/api"

import type {
  CustomerBooking,
  CustomerDeactivationReason,
  CustomerDetails,
  CustomerFilters,
  CustomerParams,
  CustomerPayment,
  CustomerPeriod,
  CustomerRow,
  CustomerSignups,
  CustomerStats,
  DeactivateCustomerInput,
  UpdateCustomerInput,
} from "../types"
import { customerEndpoints } from "./endpoints/customer"

export async function getCustomers(params: CustomerParams) {
  return (
    await apiClient.get<PaginatedResponse<CustomerRow>>(
      customerEndpoints.list,
      {
        params,
      }
    )
  ).data
}

export async function getCustomerStats() {
  return (await apiClient.get<CustomerStats>(customerEndpoints.stats)).data
}

export async function getCustomerSignups(period: CustomerPeriod) {
  return (
    await apiClient.get<CustomerSignups>(customerEndpoints.signups, {
      params: { period },
    })
  ).data
}

export async function exportCustomers(params: CustomerFilters) {
  return (
    await apiClient.get<Blob>(customerEndpoints.export, {
      params,
      responseType: "blob",
    })
  ).data
}

export async function getCustomerDetails(id: string) {
  return (await apiClient.get<CustomerDetails>(customerEndpoints.detail(id)))
    .data
}

export async function getCustomerBookings(
  id: string,
  params: PaginationParams
) {
  return (
    await apiClient.get<PaginatedResponse<CustomerBooking>>(
      customerEndpoints.bookings(id),
      { params }
    )
  ).data
}

export async function getCustomerPayments(
  id: string,
  params: PaginationParams
) {
  return (
    await apiClient.get<PaginatedResponse<CustomerPayment>>(
      customerEndpoints.payments(id),
      { params }
    )
  ).data
}

export async function updateCustomer(id: string, input: UpdateCustomerInput) {
  return (
    await apiClient.patch<CustomerRow>(customerEndpoints.detail(id), input)
  ).data
}

export async function getCustomerReasons() {
  return (
    await apiClient.get<CustomerDeactivationReason[]>(customerEndpoints.reasons)
  ).data
}

export async function deactivateCustomer(
  id: string,
  input: DeactivateCustomerInput
) {
  return (
    await apiClient.patch<CustomerRow>(customerEndpoints.deactivate(id), input)
  ).data
}

export async function reactivateCustomer(id: string) {
  return (await apiClient.patch<CustomerRow>(customerEndpoints.reactivate(id)))
    .data
}

export async function deleteCustomer(id: string) {
  return (
    await apiClient.delete<{ customerId: string; deleted: boolean }>(
      customerEndpoints.detail(id)
    )
  ).data
}
