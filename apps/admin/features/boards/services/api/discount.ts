import { apiClient } from "@/lib/api"

import type { toCreateDiscountPayload } from "../../schemas/create-discount"
import type { DiscountOption } from "../../types"
import { discountEndpoints } from "../endpoints/discount"

export async function getDiscountOptions() {
  return (await apiClient.get<DiscountOption[]>(discountEndpoints.options)).data
}

export async function createDiscount(
  payload: ReturnType<typeof toCreateDiscountPayload>
) {
  return (
    await apiClient.post<DiscountOption>(discountEndpoints.discounts, payload)
  ).data
}
