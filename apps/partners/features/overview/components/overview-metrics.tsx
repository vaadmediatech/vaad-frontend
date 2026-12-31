import {
  DashboardSection,
  DashboardSectionContent,
} from "@vaad/ui/components/dashboard"
import { MetricCard } from "@vaad/ui/components/metric-card"

const labels = [
  "Total Boards",
  "Available Boards",
  "Booked Billboards",
  "Pending Approval",
]

export function OverviewMetrics({
  preview,
}: {
  preview?: "dashboard" | "submitted"
}) {
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionContent>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {labels.map((label) => (
            <MetricCard
              key={label}
              label={label}
              value={preview === "submitted" ? "34,000" : preview ? 0 : "—"}
              changePercent={preview === "submitted" ? 2.8 : null}
            />
          ))}
        </div>
      </DashboardSectionContent>
    </DashboardSection>
  )
}
