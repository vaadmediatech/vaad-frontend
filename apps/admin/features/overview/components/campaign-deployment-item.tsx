import { Progress } from "@vaad/ui/components/progress"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import Link from "next/link"

import { campaignStatusDefinitions } from "@/constants/campaign-status"
import { adminRoutes } from "@/constants/navigation"

import type { CampaignDeployment } from "../types"

export type CampaignDeploymentItemProps = { item: CampaignDeployment }

export function CampaignDeploymentItem({ item }: CampaignDeploymentItemProps) {
  return (
    <li className="space-y-2">
      <Link
        href={adminRoutes.bookingDetails(item.bookingId)}
        aria-label={`View ${item.campaignName || "campaign"} booking details`}
        className="group block space-y-2 rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="min-w-0 text-sm font-medium wrap-anywhere group-hover:text-primary">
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
      </Link>
    </li>
  )
}
