export const boardEndpoints = {
  boards: "/billboards/admins/search",
  board: (id: string) => `/billboards/admins/${encodeURIComponent(id)}`,
  boardStats: "/billboards/admins/stats",
  assets: "/billboards/assets",
  create: "/billboards/admins",
  review: (id: string) => `/billboards/admins/${encodeURIComponent(id)}/review`,
} as const
