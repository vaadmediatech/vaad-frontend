import { DashboardPageHeader } from "@vaad/ui/components/dashboard-page-header"
import {
  DashboardSection,
  DashboardSectionContent,
} from "@vaad/ui/components/dashboard-section"
import { EmptyState } from "@vaad/ui/components/empty-state"
import type { Route } from "next"
import type { ReactNode } from "react"

export function FeaturePage({
  title,
  description,
  actions,
  backHref,
  children,
}: {
  title: string
  description: string
  actions?: ReactNode
  backHref?: Route
  children?: ReactNode
}) {
  return (
    <>
      <DashboardPageHeader
        title={title}
        description={description}
        actions={actions}
        backHref={backHref}
      />
      {children ?? (
        <DashboardSection variant="outlined">
          <DashboardSectionContent>
            <EmptyState
              title="Coming soon"
              description={`${title} will be available here once the feature is connected.`}
            />
          </DashboardSectionContent>
        </DashboardSection>
      )}
    </>
  )
}
