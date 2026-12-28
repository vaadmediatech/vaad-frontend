"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { ApiError } from "@vaad/api-client"

import { checkoutKeys } from "../../constants/queries"
import type { CheckoutRequest } from "../../schemas/checkout"
import { payForOrder, submitCheckout } from "../../services/api"
import type { PaymentReturnUrls } from "../../types"
import { redirectToPayment } from "../../utils/payment"

export function useSubmitCheckout(
  userId: string,
  returnUrls?: PaymentReturnUrls
) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (body: CheckoutRequest) => submitCheckout(body, returnUrls),
    onSuccess: () => {
      void client.invalidateQueries({ queryKey: checkoutKeys.saved(userId) })
    },
  })
}

/** Both initial and resumed payments use the same validated gateway redirect. */
export function useResumePayment(
  userId: string,
  returnUrls?: PaymentReturnUrls
) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => payForOrder(id, returnUrls),
    onSuccess: (payment) => {
      void client.invalidateQueries({ queryKey: checkoutKeys.saved(userId) })
      redirectToPayment(payment.paymentLink)
    },
  })
}

export function isAmbiguousCheckoutError(error: Error) {
  return (
    !(error instanceof ApiError) ||
    error.status === undefined ||
    error.status >= 500
  )
}
