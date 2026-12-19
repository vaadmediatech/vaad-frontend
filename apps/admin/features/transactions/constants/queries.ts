export const transactionKeys = {
  detail: (id: string) => ["admin-transactions", "detail", id] as const,
}
