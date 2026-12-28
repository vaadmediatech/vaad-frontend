import type { ServiceRequestParams } from "../types"

export const serviceRequestKeys = {
  all: ["admin-service-requests"] as const,
  list: (params: ServiceRequestParams) =>
    ["admin-service-requests", "list", params] as const,
  stats: ["admin-service-requests", "stats"] as const,
  detail: (id: string) => ["admin-service-requests", "detail", id] as const,
}
