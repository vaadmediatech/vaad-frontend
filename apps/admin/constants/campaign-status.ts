import type { DeploymentStatus } from "@vaad/types"
import type { StatusDefinition } from "@vaad/ui/components/status-badge"

export const campaignStatusDefinitions = {
  AWAITING_DEPLOYMENT: { label: "Awaiting deployment", tone: "neutral" },
  DISPATCH_TO_SITE: { label: "Dispatch to site", tone: "warning" },
  INSTALLATION_ONGOING: { label: "Installation ongoing", tone: "warning" },
  LIVE: { label: "Live", tone: "success" },
  COMPLETED: { label: "Completed", tone: "success" },
} satisfies Record<DeploymentStatus, StatusDefinition>
