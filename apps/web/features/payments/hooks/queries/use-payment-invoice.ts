"use client"

import { useQuery } from "@tanstack/react-query"

import { paymentQueryKeys } from "../../constants/queries"
import { getPaymentInvoice } from "../../services/api"

export function usePaymentInvoice(
  userId: string,
  orderId: string,
  enabled: boolean
) {
  return useQuery({
    queryKey: paymentQueryKeys.invoice(userId, orderId),
    queryFn: () => getPaymentInvoice(orderId),
    enabled: Boolean(userId && orderId && enabled),
  })
}
