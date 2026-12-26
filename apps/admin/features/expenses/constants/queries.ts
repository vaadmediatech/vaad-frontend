import type { ExpenseParams } from "../types"

export const expenseKeys = {
  all: ["admin-expenses"] as const,
  list: (params: ExpenseParams) => ["admin-expenses", "list", params] as const,
  stats: ["admin-expenses", "stats"] as const,
  detail: (id: string) => ["admin-expenses", "detail", id] as const,
}
