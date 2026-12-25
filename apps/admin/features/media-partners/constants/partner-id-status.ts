import type { StatusDefinition } from "@vaad/ui/components/status-badge"

import type { PartnerIdStatus } from "../types"

export const partnerIdStatusDefinitions = {
  ASSIGNED: { label: "Assigned", tone: "success-soft" },
  UNASSIGNED: { label: "Unassigned", tone: "danger" },
} satisfies Record<PartnerIdStatus, StatusDefinition>

export const partnerIdStatusFilters = [
  { value: "ASSIGNED", label: "Assigned" },
  { value: "UNASSIGNED", label: "Unassigned" },
]
