"use client"

import { useSession } from "@vaad/auth/client"
import {
  DashboardPageHeader,
  DashboardSection,
  DashboardSectionContent,
} from "@vaad/ui/components/dashboard"
import { PaginationControls } from "@vaad/ui/components/pagination-controls"
import { parseAsInteger, useQueryStates } from "nuqs"

import { useRecentDashboardActivity } from "../hooks/queries/use-customer-overview"
import { RecentActivityList } from "./recent-activity-list"

const defaultPageSize = 10

export function ActivitiesPage() {
  const { data: session } = useSession()
  const [values, setValues] = useQueryStates(
    {
      activityPage: parseAsInteger.withDefault(1),
      activityLimit: parseAsInteger.withDefault(defaultPageSize),
    },
    { history: "replace", shallow: true }
  )
  const userId = session?.user?.id ?? ""
  const page = Math.max(1, values.activityPage)
  const pageSize = Math.min(50, Math.max(defaultPageSize, values.activityLimit))
  const query = useRecentDashboardActivity(Boolean(userId), page, pageSize)

  return (
    <div className="space-y-6">
      <DashboardPageHeader title="Recent Activities" backHref="/dashboard" />
      <DashboardSection variant="outlined">
        <DashboardSectionContent>
          <RecentActivityList userId={userId} page={page} limit={pageSize} />
          {!!query.data?.count && (
            <PaginationControls
              className="mt-4"
              page={page}
              pageSize={pageSize}
              total={query.data.count}
              onPageChange={(activityPage) => void setValues({ activityPage })}
              onPageSizeChange={(activityLimit) =>
                void setValues({ activityLimit, activityPage: 1 })
              }
            />
          )}
        </DashboardSectionContent>
      </DashboardSection>
    </div>
  )
}
