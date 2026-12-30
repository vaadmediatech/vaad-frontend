"use client"

import { useQuery } from "@tanstack/react-query"

import { transactionQueryKeys } from "../../constants/queries"
import {
  getCustomerTransactions,
  getCustomerTransactionStats,
} from "../../services/api"
import type { CustomerTransactionParams } from "../../types"

export function useCustomerTransactions(
  userId: string,
  params: CustomerTransactionParams
) {
  return useQuery({
    queryKey: transactionQueryKeys.list(userId, params),
    queryFn: () => getCustomerTransactions(params),
    enabled: Boolean(userId),
  })
}

export function useCustomerTransactionStats(userId: string) {
  return useQuery({
    queryKey: transactionQueryKeys.stats(userId),
    queryFn: getCustomerTransactionStats,
    enabled: Boolean(userId),
  })
}
