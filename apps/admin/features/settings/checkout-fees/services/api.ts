import { apiClient } from "@/lib/api"

import {
  apiCheckoutFeeResponseSchema,
  checkoutFeeUpdateToApi,
  type UpdateCheckoutFeeSettings,
} from "../schemas/checkout-fee"
import { checkoutFeeEndpoints } from "./endpoints"

export async function getCheckoutFeeSettings() {
  const { data } = await apiClient.get<unknown>(checkoutFeeEndpoints.settings)
  return apiCheckoutFeeResponseSchema.parse(data)
}

export async function updateCheckoutFeeSettings(
  input: UpdateCheckoutFeeSettings
) {
  const { data } = await apiClient.patch<unknown>(
    checkoutFeeEndpoints.settings,
    checkoutFeeUpdateToApi(input)
  )
  return apiCheckoutFeeResponseSchema.parse(data)
}
