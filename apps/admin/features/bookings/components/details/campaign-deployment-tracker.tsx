import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"

export function CampaignDeploymentTracker() {
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Campaign deployment tracker" />
      <DashboardSectionContent>
        <div className="py-10 text-center">
          <p className="text-sm font-medium">
            Deployment tracking not available yet
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Your campaign deployment progress will appear here once your booking
            is confirmed.
          </p>
        </div>
      </DashboardSectionContent>
    </DashboardSection>
  )
}
