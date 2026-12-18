export const boardsEndpoints = {
  boards: "/billboards/admins/search",
  board: (id: string) => `/billboards/admins/${encodeURIComponent(id)}`,
  boardStats: "/billboards/admins/stats",
  assets: "/billboards/assets",
  create: "/billboards/admins",
  partners: "/media-partners/admins/options",
  partner: (id: string) => `/media-partners/admins/${encodeURIComponent(id)}`,
  discounts: "/discounts/admins",
  discountOptions: "/discounts/admins/options",
} as const
