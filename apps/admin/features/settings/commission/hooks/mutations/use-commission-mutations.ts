"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"

import { commissionKeys } from "../../constants/queries"
import {
  updateBookingCommission,
  updateReferralReward,
} from "../../services/api"

export function useCommissionMutations() {
  const queryClient = useQueryClient()
  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: commissionKeys.all })

  return {
    booking: useMutation({
      mutationFn: updateBookingCommission,
      onSuccess: () => {
        toast.success("Booking commission settings saved.")
        return invalidate()
      },
      onError: () => toast.error("Could not save booking commission settings."),
    }),
    referral: useMutation({
      mutationFn: updateReferralReward,
      onSuccess: () => {
        toast.success("Referral commission settings saved.")
        return invalidate()
      },
      onError: () =>
        toast.error("Could not save referral commission settings."),
    }),
  }
}
