import { apiClient } from "@/lib/api"

import type { TransactionDetails } from "../types"
import { transactionEndpoints } from "./endpoints/transaction"

export async function getTransactionDetails(id: string) {
  return (
    await apiClient.get<TransactionDetails>(transactionEndpoints.detail(id))
  ).data
}
