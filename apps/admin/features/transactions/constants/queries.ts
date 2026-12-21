import type { TransactionParams } from "../types"

export const transactionKeys = {
  lists: ["admin-transactions", "list"] as const,
  list: (params: TransactionParams) =>
    ["admin-transactions", "list", params] as const,
  stats: ["admin-transactions", "stats"] as const,
  detail: (id: string) => ["admin-transactions", "detail", id] as const,
}

export const transactionMutationKeys = {
  refund: (id: string) => ["admin-transactions", "refund", id] as const,
  export: ["admin-transactions", "export"] as const,
}
