export const transactionEndpoints = {
  list: "/transactions/admins",
  stats: "/transactions/admins/stats",
  export: "/transactions/admins/export",
  refund: (id: string) =>
    `/transactions/admins/${encodeURIComponent(id)}/refund`,
  detail: (id: string) => `/transactions/admins/${encodeURIComponent(id)}`,
} as const
