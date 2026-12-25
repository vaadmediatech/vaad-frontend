"use client"

import { Button } from "@vaad/ui/components/button"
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
import { TableSkeleton } from "@vaad/ui/components/table-skeleton"

import { partnerIdColumns } from "../../columns/partner-id-columns"
import { partnerIdStatusFilters } from "../../constants/partner-id-status"
import { usePartnerIds } from "../../hooks/queries/use-partner-ids"
import { usePartnerIdFilters } from "../../hooks/use-partner-id-filters"

const filters = [
  {
    id: "partnerIdStatus",
    label: "Partner ID status",
    allLabel: "All statuses",
    options: partnerIdStatusFilters,
  },
]

export function PartnerIdsTable({ onCreate }: { onCreate: () => void }) {
  const { values, filters: requestFilters } = usePartnerIdFilters()
  const hasActiveFilters = !!values.partnerIdSearch || !!values.partnerIdStatus
  const query = usePartnerIds({
    ...requestFilters,
    page: Math.max(1, values.partnerIdPage),
    limit:
      values.partnerIdLimit > 0 && values.partnerIdLimit <= 100
        ? values.partnerIdLimit
        : 10,
  })
  const table = useDataTable({
    columns: partnerIdColumns,
    data: query.data?.foundItems ?? [],
    server: { total: query.data?.count ?? 0 },
    search: { key: "partnerIdSearch", placeholder: "Search Partner IDs" },
    filters,
    pageKey: "partnerIdPage",
    pageSizeKey: "partnerIdLimit",
  })

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="All IDs" />
      <DashboardSectionContent>
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <DataTableToolbar {...table} className="ml-auto" />
        </div>
        {query.isPending ? (
          <TableSkeleton
            columns={[
              "Partner ID",
              "Partner email address",
              "No. of associated boards",
              "Status",
              "Action",
            ]}
          />
        ) : query.isError ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : (
          <>
            <DataTableBody
              table={table.table}
              emptyState={{
                title: hasActiveFilters
                  ? "No matching Partner IDs"
                  : "No media partner IDs yet",
                description: hasActiveFilters
                  ? "Try adjusting your search or status filter."
                  : "Create a Partner ID to start assigning billboards to media partners.",
                actions: hasActiveFilters ? undefined : (
                  <Button
                    type="button"
                    variant="link"
                    size="xs"
                    onClick={onCreate}
                  >
                    Create ID
                  </Button>
                ),
              }}
            />
            {!!query.data.foundItems.length && (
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
