"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import { customerBookingKeys } from "../../constants/queries"
import {
  cancelCustomerBooking,
  submitCustomerRenewal,
} from "../../services/api"
import type {
  CustomerCancelBookingInput,
  CustomerRenewalRequest,
} from "../../types"

export function useCancelCustomerBooking(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: CustomerCancelBookingInput) =>
      cancelCustomerBooking(id, input),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: customerBookingKeys.all }),
        queryClient.invalidateQueries({
          queryKey: customerBookingKeys.detail(id),
        }),
      ])
    },
  })
}

export function useSubmitCustomerRenewal(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: CustomerRenewalRequest) =>
      submitCustomerRenewal(id, input),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: customerBookingKeys.all }),
        queryClient.invalidateQueries({
          queryKey: customerBookingKeys.detail(id),
        }),
        queryClient.invalidateQueries({
          queryKey: ["customer-bookings", "renewal-estimate", id],
        }),
      ])
    },
  })
}
