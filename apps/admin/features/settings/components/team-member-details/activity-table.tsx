"use client"

import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import {
  DataTableBody,
  DataTableFooter,
  useDataTable,
} from "@vaad/ui/components/data-table"
import { SectionError } from "@vaad/ui/components/section-error"
import { TableSkeleton } from "@vaad/ui/components/table-skeleton"
import { parseAsInteger, useQueryStates } from "nuqs"

import { teamActivityColumns } from "../../columns/team-activity-columns"
import { useTeamActivity } from "../../hooks/queries/use-team-settings"

const activityPaginationParsers = {
  teamMemberActivityPage: parseAsInteger.withDefault(1),
  teamMemberActivityLimit: parseAsInteger.withDefault(10),
}

export function TeamMemberActivity({
  id,
  enabled,
}: {
  id: string
  enabled: boolean
}) {
  const [pagination] = useQueryStates(activityPaginationParsers, {
    history: "replace",
    shallow: true,
  })
  const page = Math.max(1, pagination.teamMemberActivityPage)
  const limit =
    pagination.teamMemberActivityLimit > 0
      ? pagination.teamMemberActivityLimit
      : 10
  const query = useTeamActivity(id, page, limit, enabled)
  const table = useDataTable({
    columns: teamActivityColumns,
    data: query.data?.foundItems ?? [],
    server: { total: query.data?.count ?? 0 },
    pageKey: "teamMemberActivityPage",
    pageSizeKey: "teamMemberActivityLimit",
    defaultPageSize: 10,
  })

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Activity log" />
      <DashboardSectionContent>
        {query.isPending ? (
          <TableSkeleton columns={["Activity", "Details", "Date & Time"]} />
        ) : query.isError ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : (
          <>
            <div className="[&_tbody_td]:px-4 [&_tbody_td]:py-4 [&_thead_th]:h-auto [&_thead_th]:px-4 [&_thead_th]:py-4">
              <DataTableBody
                table={table.table}
                emptyState={{
                  title: "No activity yet",
                  description:
                    "Account changes and team activity will appear here.",
                }}
              />
            </div>
            {!!query.data?.foundItems.length && (
              <div className="mt-4">
                <DataTableFooter {...table} />
              </div>
            )}
          </>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
