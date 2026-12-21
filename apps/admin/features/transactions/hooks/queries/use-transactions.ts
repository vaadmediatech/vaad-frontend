"use client"

import { useQuery } from "@tanstack/react-query"

import { transactionKeys } from "../../constants/queries"
import { getTransactions, getTransactionStats } from "../../services/api"
import type { TransactionParams } from "../../types"

export function useTransactions(params: TransactionParams) {
  return useQuery({
    queryKey: transactionKeys.list(params),
    queryFn: () => getTransactions(params),
  })
}

export function useTransactionStats() {
  return useQuery({
    queryKey: transactionKeys.stats,
    queryFn: getTransactionStats,
  })
}
