"use client"

import { useQuery } from "@tanstack/react-query"

import { isBookingDateInPast } from "@/components/booking/date"

import { checkoutKeys } from "../../constants/queries"
import type { OrderItem } from "../../schemas/checkout"
import {
  getBookingSummary,
  getCheckoutOrder,
  getSavedOrders,
  verifyPayment,
} from "../../services/api"

export function useBookingSummary(userId: string, items: OrderItem[]) {
  return useQuery({
    queryKey: checkoutKeys.summary(userId, items),
    queryFn: () => getBookingSummary(items),
    enabled:
      items.length > 0 &&
      items.every(
        (item) => !!item.startDate && !isBookingDateInPast(item.startDate)
      ),
    staleTime: 0,
  })
}

export function useCheckoutOrder(userId: string, id?: string) {
  return useQuery({
    queryKey: checkoutKeys.order(userId, id ?? ""),
    queryFn: () => getCheckoutOrder(id!),
    enabled: !!id,
  })
}

export function useSavedOrders(userId: string, enabled = true) {
  return useQuery({
    queryKey: checkoutKeys.saved(userId),
    queryFn: getSavedOrders,
    enabled,
  })
}

export function usePaymentVerification(userId: string, reference?: string) {
  return useQuery({
    queryKey: checkoutKeys.verification(userId, reference),
    queryFn: () => verifyPayment(reference!),
    enabled: Boolean(userId && reference),

    refetchInterval: (query) =>
      query.state.data?.status === "PENDING" && query.state.dataUpdateCount < 4
        ? 3000
        : false,
  })
}
