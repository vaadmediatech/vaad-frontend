import type { StatusDefinition } from "@vaad/ui/components/status-badge"

export const subscriptionStatuses = ["ACTIVE", "EXPIRED"] as const

export type SubscriptionStatus = (typeof subscriptionStatuses)[number]

export const subscriptionStatusDefinitions = {
  ACTIVE: { label: "Active", tone: "success" },
  EXPIRED: { label: "Expired", tone: "danger" },
} satisfies Record<SubscriptionStatus, StatusDefinition>

export const subscriptionStatusOptions = subscriptionStatuses.map((value) => ({
  value,
  label: subscriptionStatusDefinitions[value].label,
}))
