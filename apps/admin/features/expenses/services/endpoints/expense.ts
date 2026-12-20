const expenses = "/expenses/admins"

export const expenseEndpoints = {
  list: expenses,
  stats: `${expenses}/stats`,
  receipts: `${expenses}/receipts`,
  detail: (id: string) => `${expenses}/${encodeURIComponent(id)}`,
} as const
