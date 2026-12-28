export const serviceEndpoints = {
  list: "/services/admins",
  stats: "/services/admins/stats",
  detail: (id: string) => `/services/admins/${encodeURIComponent(id)}`,
} as const
