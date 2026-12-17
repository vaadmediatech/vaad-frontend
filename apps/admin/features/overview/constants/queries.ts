import type { ActivityParams } from "../types"

export const overviewKeys = {
  all: ["overview"] as const,
  summary: ["overview", "summary"] as const,
  bookings: ["overview", "bookings"] as const,
  attention: ["overview", "attention"] as const,
  deployments: ["overview", "deployments"] as const,
  activities: (params: ActivityParams) =>
    ["overview", "activities", params] as const,
}
