import { useQuery } from "@tanstack/react-query"

import { getCheckoutFeeSettings } from "../../services/api"

export const checkoutFeeKeys = {
  all: ["settings", "checkout-fee"] as const,
}

export function useCheckoutFeeSettings(enabled = true) {
  return useQuery({
    queryKey: checkoutFeeKeys.all,
    queryFn: getCheckoutFeeSettings,
    enabled,
  })
}
