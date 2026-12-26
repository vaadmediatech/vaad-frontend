import type { SubscriptionParams } from "../types"

export const subscriptionKeys = {
  all: ["admin-subscriptions"] as const,
  list: (params: SubscriptionParams) =>
    ["admin-subscriptions", "list", params] as const,
  stats: ["admin-subscriptions", "stats"] as const,
}
