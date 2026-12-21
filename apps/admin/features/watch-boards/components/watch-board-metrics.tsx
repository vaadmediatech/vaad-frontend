"use client"

import { formatNumber } from "@vaad/lib"
import {
  DashboardSection,
  DashboardSectionContent,
} from "@vaad/ui/components/dashboard"
import {
  MetricCard,
  MetricCardsSkeleton,
} from "@vaad/ui/components/metric-card"
import { SectionError } from "@vaad/ui/components/section-error"

import { useWatchBoardStats } from "../hooks/queries/use-watch-boards"

const metrics = [
  ["totalWatches", "Total watches"],
  ["boardsWatched", "Boards watched"],
  ["availableBoards", "Available boards"],
] as const

export function WatchBoardMetrics() {
  const query = useWatchBoardStats()
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionContent>
        {query.isPending ? (
          <MetricCardsSkeleton count={3} />
        ) : query.isError ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-3">
            {metrics.map(([key, label]) => (
              <MetricCard
                key={key}
                label={label}
                value={formatNumber(query.data[key].value)}
                changePercent={query.data[key].changePercent}
              />
            ))}
          </div>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
