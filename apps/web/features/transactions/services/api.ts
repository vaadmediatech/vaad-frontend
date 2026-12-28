import type { PaginatedResponse } from "@vaad/types"

import { apiClient } from "@/lib/api"

import type {
  CustomerTransaction,
  CustomerTransactionParams,
  CustomerTransactionStats,
} from "../types"
import { transactionEndpoints } from "./endpoints"

export async function getCustomerTransactions(
  params: CustomerTransactionParams
) {
  const { data } = await apiClient.get<PaginatedResponse<CustomerTransaction>>(
    transactionEndpoints.list,
    { params }
  )
  return data
}

export async function getCustomerTransactionStats() {
  const { data } = await apiClient.get<CustomerTransactionStats>(
    transactionEndpoints.stats
  )
  return data
}
