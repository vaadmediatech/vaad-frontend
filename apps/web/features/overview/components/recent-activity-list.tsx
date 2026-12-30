"use client"

import { EmptyState } from "@vaad/ui/components/empty-state"
import { ItemGroup } from "@vaad/ui/components/item"
import { Loading } from "@vaad/ui/components/loading"
import { SectionError } from "@vaad/ui/components/section-error"

import { useRecentDashboardActivity } from "../hooks/queries/use-customer-overview"
import { RecentActivityItem } from "./recent-activity-item"

export function RecentActivityList({
  userId,
  page = 1,
  limit = 4,
}: {
  userId: string
  page?: number
  limit?: number
}) {
  const query = useRecentDashboardActivity(Boolean(userId), page, limit)

  if (query.isPending)
    return <Loading className="min-h-48" label="Loading recent activity…" />
  if (query.isError)
    return <SectionError onRetry={() => void query.refetch()} />
  if (!query.data.foundItems.length)
    return (
      <EmptyState
        className="min-h-48"
        media={null}
        title="No Recent Activity"
        description="Your recent bookings, payments and campaign updates will appear here as you use VAAD."
      />
    )

  return (
    <ItemGroup spacing="none">
      {query.data.foundItems.map((activity) => (
        <RecentActivityItem key={activity.notificationId} activity={activity} />
      ))}
    </ItemGroup>
  )
}
