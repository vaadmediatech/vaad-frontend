"use client"

import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import {
  DataTableBody,
  DataTableFooter,
  DataTableToolbar,
  useDataTable,
} from "@vaad/ui/components/data-table"
import { SectionError } from "@vaad/ui/components/section-error"
import { Skeleton } from "@vaad/ui/components/skeleton"
import { Stat, StatLabel, StatValue } from "@vaad/ui/components/stat"
import { TableSkeleton } from "@vaad/ui/components/table-skeleton"
import {
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
  useQueryStates,
} from "nuqs"

import { teamMemberColumns } from "../../columns/team-member-columns"
import { teamMemberStatusOptions } from "../../constants/team-member-status"
import { useTeam, useTeamStats } from "../../hooks/queries/use-team-settings"
import { teamMemberStatusSchema } from "../../schemas/team"

const parsers = {
  teamSearch: parseAsString.withDefault(""),
  teamStatus: parseAsStringLiteral(teamMemberStatusSchema.options),
  teamPage: parseAsInteger.withDefault(1),
  teamLimit: parseAsInteger.withDefault(10),
}

const filters = [
  {
    id: "teamStatus",
    label: "Status",
    allLabel: "All status",
    options: [...teamMemberStatusOptions],
  },
]

const statDefinitions = [
  { label: "Total Team Members", key: "totalMembers" },
  { label: "Active Members", key: "activeMembers" },
  { label: "Pending Invitations", key: "pendingInvites" },
] as const

export function TeamMembersSection({ enabled = true }: { enabled?: boolean }) {
  const [values] = useQueryStates(parsers, {
    history: "replace",
    shallow: true,
  })
  const page = Math.max(1, values.teamPage)
  const limit = values.teamLimit > 0 ? values.teamLimit : 10
  const statsQuery = useTeamStats(enabled)
  const teamQuery = useTeam(
    {
      page,
      limit,
      search: values.teamSearch || undefined,
      status: values.teamStatus ?? undefined,
    },
    enabled
  )
  const table = useDataTable({
    columns: teamMemberColumns,
    data: teamQuery.data?.foundItems ?? [],
    server: { total: teamQuery.data?.count ?? 0 },
    search: { key: "teamSearch", placeholder: "Search team members" },
    filters,
    pageKey: "teamPage",
    pageSizeKey: "teamLimit",
  })

  return (
    <>
      <DashboardSection variant="outlined">
        <DashboardSectionContent>
          <div className="grid gap-4 sm:grid-cols-3">
            {statsQuery.isPending ? (
              <TeamStatsSkeleton />
            ) : statsQuery.isError ? (
              <div className="sm:col-span-3">
                <SectionError onRetry={() => void statsQuery.refetch()} />
              </div>
            ) : (
              statDefinitions.map(({ key, label }) => (
                <Stat key={key}>
                  <StatLabel>{label}</StatLabel>
                  <StatValue>{statsQuery.data[key]}</StatValue>
                </Stat>
              ))
            )}
          </div>
        </DashboardSectionContent>
      </DashboardSection>

      <DashboardSection variant="outlined">
        <DashboardSectionHeader
          title="Team members"
          className="flex flex-wrap items-center justify-between"
          action={<DataTableToolbar {...table} />}
        />
        <DashboardSectionContent>
          {teamQuery.isPending ? (
            <TableSkeleton
              columns={[
                "Name",
                "Email",
                "Role",
                "Status",
                "Date added",
                "Action",
              ]}
              rows={5}
            />
          ) : teamQuery.isError ? (
            <SectionError onRetry={() => void teamQuery.refetch()} />
          ) : (
            <>
              <DataTableBody
                table={table.table}
                emptyState={{
                  title:
                    table.searchValue || table.values.teamStatus
                      ? "No matching team members"
                      : "No team members yet",
                  description:
                    table.searchValue || table.values.teamStatus
                      ? "Try changing the search or status filter."
                      : "Team members will appear here when they are invited.",
                }}
              />
              {!!teamQuery.data?.foundItems.length && (
                <div className="mt-4">
                  <DataTableFooter {...table} />
                </div>
              )}
            </>
          )}
        </DashboardSectionContent>
      </DashboardSection>
    </>
  )
}

function TeamStatsSkeleton() {
  return statDefinitions.map(({ key, label }) => (
    <Stat key={key} aria-label={`Loading ${label}`}>
      <Skeleton className="h-4 w-36" />
      <Skeleton className="h-8 w-12" />
    </Stat>
  ))
}
