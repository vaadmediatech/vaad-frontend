export const transactionEndpoints = {
  detail: (id: string) => `/transactions/admins/${encodeURIComponent(id)}`,
} as const
