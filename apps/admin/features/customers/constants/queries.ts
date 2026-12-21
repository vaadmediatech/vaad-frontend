import type { CustomerParams, CustomerPeriod } from "../types"

export const customerKeys = {
  all: ["admin-customers"] as const,
  list: (params: CustomerParams) =>
    ["admin-customers", "list", params] as const,
  detail: (id: string) => ["admin-customers", "detail", id] as const,
  bookings: (id: string, page: number, limit: number) =>
    ["admin-customers", id, "bookings", page, limit] as const,
  payments: (id: string, page: number, limit: number) =>
    ["admin-customers", id, "payments", page, limit] as const,
  reasons: ["admin-customers", "reasons"] as const,
  stats: ["admin-customers", "stats"] as const,
  signups: (period: CustomerPeriod) =>
    ["admin-customers", "signups", period] as const,
}
