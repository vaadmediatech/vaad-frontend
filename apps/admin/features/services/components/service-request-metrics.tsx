import {
  DashboardSection,
  DashboardSectionContent,
} from "@vaad/ui/components/dashboard"
import { MetricCard } from "@vaad/ui/components/metric-card"

const metrics = [
  ["All services", "34,000"],
  ["Print", "34,000"],
  ["Television", "34,000"],
  ["Radio", "34,000"],
  ["Digital marketing", "34,000"],
  ["ARCON vetting", "34,000"],
] as const

export function ServiceRequestMetrics() {
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionContent>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {metrics.map(([label, value]) => (
            <MetricCard
              key={label}
              label={label}
              value={value}
              changePercent={2.8}
            />
          ))}
        </div>
      </DashboardSectionContent>
    </DashboardSection>
  )
}
