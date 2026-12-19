import type { PaginatedResponse, PaginationParams } from "@vaad/types"

import type { toCreateDiscountPayload } from "@/features/boards/schemas/create-discount"
import type {
  Discount,
  DiscountBoard,
  DiscountOption,
  DiscountParams,
  DiscountStats,
} from "@/features/boards/types"
import { apiClient } from "@/lib/api"

import { discountEndpoints } from "../endpoints/discount"

export async function getDiscountOptions() {
  return (await apiClient.get<DiscountOption[]>(discountEndpoints.options)).data
}

export async function getDiscounts(params: DiscountParams) {
  return (
    await apiClient.get<PaginatedResponse<Discount>>(
      discountEndpoints.discounts,
      { params }
    )
  ).data
}

export async function getDiscountStats() {
  return (await apiClient.get<DiscountStats>(discountEndpoints.stats)).data
}

export async function getDiscount(id: string) {
  return (await apiClient.get<Discount>(discountEndpoints.detail(id))).data
}

export async function getDiscountBoards(id: string, params: PaginationParams) {
  return (
    await apiClient.get<PaginatedResponse<DiscountBoard>>(
      discountEndpoints.boards(id),
      { params }
    )
  ).data
}

export async function createDiscount(
  payload: Partial<ReturnType<typeof toCreateDiscountPayload>>
) {
  return (await apiClient.post<Discount>(discountEndpoints.discounts, payload))
    .data
}

export async function updateDiscount(
  id: string,
  payload: Partial<ReturnType<typeof toCreateDiscountPayload>>
) {
  return (
    await apiClient.patch<Discount>(discountEndpoints.detail(id), payload)
  ).data
}

export async function deleteDiscount(id: string) {
  const { data } = await apiClient.delete<{ id: string; deleted: boolean }>(
    discountEndpoints.detail(id)
  )
  if (!data.deleted) throw new Error("The discount could not be deleted.")
  return data
}

export async function duplicateDiscount(id: string) {
  return (await apiClient.post<Discount>(discountEndpoints.duplicate(id))).data
}
