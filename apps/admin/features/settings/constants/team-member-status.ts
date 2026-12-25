import { type StatusDefinition } from "@vaad/ui/components/status-badge"

import { teamMemberStatusSchema } from "../schemas/team"
import type { TeamMemberStatus } from "../types"

export const teamMemberStatusDefinitions = {
  ACTIVE: { label: "Active", tone: "success-soft" },
  PENDING: { label: "Pending", tone: "warning-soft" },
  DEACTIVATED: { label: "Deactivated", tone: "neutral" },
} satisfies Record<TeamMemberStatus, StatusDefinition>

export const teamMemberStatusOptions = teamMemberStatusSchema.options.map(
  (value) => ({ value, label: teamMemberStatusDefinitions[value].label })
)
