import { Progress } from "@vaad/ui/components/progress"
import { StatusBadge } from "@vaad/ui/components/status-badge"

import { campaignStatusDefinitions } from "@/constants/campaign-status"

import type { CampaignDeployment } from "../types"

export type CampaignDeploymentItemProps = { item: CampaignDeployment }

export function CampaignDeploymentItem({ item }: CampaignDeploymentItemProps) {
  return (
    <li className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="min-w-0 text-sm font-medium wrap-anywhere">
          {item.campaignName || "Campaign"}
        </h3>
        <StatusBadge
          status={item.deploymentStatus || "Unknown"}
          definitions={campaignStatusDefinitions}
          size="sm"
        />
      </div>
      <p className="text-xs wrap-anywhere text-muted-foreground">
        {[item.location, item.state].filter(Boolean).join(", ")}
      </p>
      <Progress
        aria-label={`${item.campaignName || "Campaign"} deployment`}
        value={
          Number.isFinite(item.progress)
            ? Math.min(100, Math.max(0, item.progress))
            : 0
        }
        variant={
          item.deploymentStatus === "LIVE" ||
          item.deploymentStatus === "COMPLETED"
            ? "success"
            : item.deploymentStatus === "AWAITING_DEPLOYMENT"
              ? "neutral"
              : "warning"
        }
      />
    </li>
  )
}
