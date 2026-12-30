"use client"

import { EmptyState } from "@vaad/ui/components/empty-state"
import { Loading } from "@vaad/ui/components/loading"
import { SectionError } from "@vaad/ui/components/section-error"

import { useActiveCampaigns } from "../hooks/queries/use-customer-overview"
import { ActiveCampaignItem } from "./active-campaign-item"

export function ActiveCampaignList({
  userId,
  page = 1,
  limit = 2,
}: {
  userId: string
  page?: number
  limit?: number
}) {
  const query = useActiveCampaigns(Boolean(userId), page, limit)

  if (query.isPending)
    return <Loading className="min-h-40" label="Loading campaigns…" />
  if (query.isError)
    return <SectionError onRetry={() => void query.refetch()} />
  if (!query.data.foundItems.length)
    return (
      <EmptyState
        className="min-h-40"
        media={null}
        title="No Active Campaigns Yet"
        description="Your active campaigns will appear here once your bookings are confirmed and campaigns are underway."
      />
    )

  return (
    <div className="space-y-3">
      {query.data.foundItems.map((campaign) => (
        <ActiveCampaignItem key={campaign.bookingId} campaign={campaign} />
      ))}
    </div>
  )
}
