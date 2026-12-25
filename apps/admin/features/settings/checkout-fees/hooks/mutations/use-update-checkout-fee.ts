import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"

import { updateCheckoutFeeSettings } from "../../services/api"
import type { UpdateCheckoutFeeSettings } from "../../types"
import { checkoutFeeKeys } from "../queries/use-checkout-fee-settings"

export function useUpdateCheckoutFee() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: UpdateCheckoutFeeSettings) =>
      updateCheckoutFeeSettings(input),
    onSuccess: (settings) => {
      queryClient.setQueryData(checkoutFeeKeys.all, settings)
      toast.success("Checkout fee settings saved.")
    },
    onError: () =>
      toast.error("Could not save checkout fee settings. Please try again."),
  })
}
