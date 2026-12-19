export const discountEndpoints = {
  discounts: "/discounts/admins",
  options: "/discounts/admins/options",
  stats: "/discounts/admins/stats",
  detail: (id: string) => `/discounts/admins/${encodeURIComponent(id)}`,
  boards: (id: string) => `/discounts/admins/${encodeURIComponent(id)}/boards`,
  duplicate: (id: string) =>
    `/discounts/admins/${encodeURIComponent(id)}/duplicate`,
} as const
