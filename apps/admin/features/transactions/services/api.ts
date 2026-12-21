import type { PaginatedResponse } from "@vaad/types"

import { apiClient } from "@/lib/api"

import type {
  TransactionDetails,
  TransactionFilters,
  TransactionParams,
  TransactionRow,
  TransactionStats,
} from "../types"
import { transactionEndpoints } from "./endpoints/transaction"

export async function getTransactionDetails(id: string) {
  return (
    await apiClient.get<TransactionDetails>(transactionEndpoints.detail(id))
  ).data
}

export async function getTransactions(params: TransactionParams) {
  return (
    await apiClient.get<PaginatedResponse<TransactionRow>>(
      transactionEndpoints.list,
      { params }
    )
  ).data
}

export async function getTransactionStats() {
  return (await apiClient.get<TransactionStats>(transactionEndpoints.stats))
    .data
}

export async function exportTransactions(params: TransactionFilters) {
  return (
    await apiClient.get<Blob>(transactionEndpoints.export, {
      params,
      responseType: "blob",
    })
  ).data
}

export async function refundTransaction(
  id: string,
  input: { amount?: number; reason?: string }
) {
  return (
    await apiClient.post<TransactionDetails>(
      transactionEndpoints.refund(id),
      input
    )
  ).data
}
