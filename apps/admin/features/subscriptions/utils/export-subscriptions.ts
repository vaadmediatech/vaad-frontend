import type { ExportSubscriptionsValues } from "../schemas/export-subscriptions"
import type { SubscriptionFilters } from "../types"

export const defaultSubscriptionExport: ExportSubscriptionsValues = {
  scope: "all",
  range: "all",
  status: "all",
  from: "",
  to: "",
}

export function subscriptionExportParams(
  values: ExportSubscriptionsValues,
  current: SubscriptionFilters
): SubscriptionFilters {
  return {
    search: values.scope === "current" ? current.search : undefined,
    status: values.status === "all" ? undefined : values.status,
    range: values.range === "custom" ? undefined : values.range,
    from: values.range === "custom" ? values.from : undefined,
    to: values.range === "custom" ? values.to : undefined,
  }
}
