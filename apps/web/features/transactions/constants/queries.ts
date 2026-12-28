import type { CustomerTransactionParams } from "../types"

export const transactionQueryKeys = {
  all: ["customer-transactions"] as const,
  list: (userId: string, params: CustomerTransactionParams) =>
    [...transactionQueryKeys.all, userId, "list", params] as const,
  stats: (userId: string) =>
    [...transactionQueryKeys.all, userId, "stats"] as const,
}
