import type { StatusDefinition } from "@vaad/ui/components/status-badge"

import type { CustomerStatus } from "../types"

export const customerStatusDefinitions = {
  ACTIVE: { label: "Active", tone: "success" },
  DEACTIVATED: { label: "Deactivated", tone: "danger" },
  AWAITING_EMAIL_VERIFICATION: {
    label: "Awaiting email verification",
    tone: "warning",
  },
} satisfies Record<CustomerStatus, StatusDefinition>

export const customerStatuses = Object.entries(customerStatusDefinitions).map(
  ([value, { label }]) => ({ value, label })
)
