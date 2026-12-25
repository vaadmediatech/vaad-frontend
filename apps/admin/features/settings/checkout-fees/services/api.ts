import { apiClient } from "@/lib/api"

import type { CheckoutFeeSettings, UpdateCheckoutFeeSettings } from "../types"
import { checkoutFeeEndpoints } from "./endpoints"

export async function getCheckoutFeeSettings() {
  return (
    await apiClient.get<CheckoutFeeSettings>(checkoutFeeEndpoints.settings)
  ).data
}

export async function updateCheckoutFeeSettings(
  input: UpdateCheckoutFeeSettings
) {
  return (
    await apiClient.patch<CheckoutFeeSettings>(
      checkoutFeeEndpoints.settings,
      input
    )
  ).data
}
