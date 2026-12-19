export const boardEndpoints = {
  boards: "/billboards/admins/search",
  board: (id: string) => `/billboards/admins/${encodeURIComponent(id)}`,
  boardStats: "/billboards/admins/stats",
  assets: "/billboards/assets",
  create: "/billboards/admins",
} as const
