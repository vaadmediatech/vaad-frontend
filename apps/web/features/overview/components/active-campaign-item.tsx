import { formatDate } from "@vaad/lib"
import {
  StatusBadge,
  type StatusDefinition,
} from "@vaad/ui/components/status-badge"

import type { CustomerActiveCampaign } from "../types"

const deploymentStageColors: Record<string, string> = {
  AWAITING_DEPLOYMENT: "bg-amber-800",
  DISPATCH_TO_SITE: "bg-orange-500",
  INSTALLATION_ONGOING: "bg-yellow-400",
  LIVE: "bg-emerald-500",
  MONITORING: "bg-sky-500",
  COMPLETED: "bg-rose-500",
}

const deploymentStatusTones: Record<string, StatusDefinition["tone"]> = {
  MONITORING: "info",
}

export function ActiveCampaignItem({
  campaign,
}: {
  campaign: CustomerActiveCampaign
}) {
  return (
    <article className="space-y-3 rounded-xl border border-grey-20 p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold">{campaign.name}</h3>
          <p className="text-sm text-muted-foreground">
            Booking {campaign.reference} · {campaign.mediaType}
          </p>
        </div>
        <StatusBadge
          status={campaign.deploymentStatus}
          definitions={{
            [campaign.deploymentStatus]: {
              label: campaign.deploymentLabel,
              tone:
                deploymentStatusTones[campaign.deploymentStatus] ?? "neutral",
            },
          }}
        />
      </div>
      <div className="flex items-center justify-between text-sm">
        <span>Campaign deployment progress</span>
        <span>
          {campaign.progress.step}/{campaign.progress.total}
        </span>
      </div>
      <ol
        aria-label={`Campaign progress ${campaign.progress.step} of ${campaign.progress.total}`}
        className="grid grid-cols-2 gap-x-2 gap-y-1 text-xs text-muted-foreground sm:grid-cols-3 lg:grid-cols-6"
      >
        {campaign.stages.map((stage) => (
          <li key={`${campaign.bookingId}-${stage.label}`} className="min-w-0">
            <span
              aria-hidden="true"
              className={`mb-1 block h-1 rounded-full ${stage.state === "UPCOMING" ? "bg-muted" : (deploymentStageColors[stage.status] ?? "bg-primary")}`}
            />
            <span
              className={
                stage.state === "CURRENT"
                  ? "font-semibold text-foreground"
                  : stage.state === "COMPLETED"
                    ? "font-medium text-foreground"
                    : ""
              }
            >
              {stage.label}
            </span>
            {stage.date && (
              <span className="mt-1 block font-normal text-muted-foreground">
                {formatDate(stage.date)}
              </span>
            )}
          </li>
        ))}
      </ol>
    </article>
  )
}
