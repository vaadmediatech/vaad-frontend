import {
  DashboardSection,
  DashboardSectionContent,
} from "@vaad/ui/components/dashboard"
import { MetricCard } from "@vaad/ui/components/metric-card"

const mockStats = {
  total: { count: 0, lastWeekCount: 0, changePercent: null },
  approved: { count: 0, lastWeekCount: 0, changePercent: null },
  pending: { count: 0, lastWeekCount: 0, changePercent: null },
  rejected: { count: 0, lastWeekCount: 0, changePercent: null },
}

export function BoardMetrics() {
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionContent>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {(
            [
              ["Total Boards", mockStats.total],
              ["Approved", mockStats.approved],
              ["Pending Approval", mockStats.pending],
              ["Rejected", mockStats.rejected],
            ] as const
          ).map(([label, metric]) => (
            <MetricCard
              key={label}
              label={label}
              value={metric.count}
              changePercent={metric.changePercent}
            />
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Sample figures. Live board statistics are unavailable.
        </p>
      </DashboardSectionContent>
    </DashboardSection>
  )
}
