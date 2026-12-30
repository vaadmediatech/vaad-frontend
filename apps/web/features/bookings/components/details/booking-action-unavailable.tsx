import { DashboardPageHeader } from "@vaad/ui/components/dashboard"
import { EmptyState } from "@vaad/ui/components/empty-state"
import type { Route } from "next"

export function BookingActionUnavailable({
  pageTitle,
  title,
  description,
  backHref,
}: {
  pageTitle: string
  title: string
  description: string
  backHref: Route
}) {
  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title={pageTitle}
        backHref={backHref}
        backLabel="Back to booking details"
      />
      <EmptyState title={title} description={description} />
    </div>
  )
}
