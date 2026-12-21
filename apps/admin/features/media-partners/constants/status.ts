import type { StatusDefinition } from "@vaad/ui/components/status-badge"

import type { PartnerStatus } from "../types"

export const partnerStatusDefinitions = {
  ACTIVE: { label: "Active", tone: "success" },
  PENDING: { label: "Pending", tone: "warning" },
  INCOMPLETE: { label: "Incomplete", tone: "info" },
  DECLINED: { label: "Declined", tone: "danger" },
  SUSPENDED: { label: "Suspended", tone: "danger" },
} satisfies Record<PartnerStatus, StatusDefinition>

export const partnerStatuses = Object.entries(partnerStatusDefinitions).map(
  ([value, { label }]) => ({ value, label })
)
