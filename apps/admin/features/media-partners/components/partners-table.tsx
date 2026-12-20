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
import { TableSkeleton } from "@vaad/ui/components/table-skeleton"

import { partnerColumns } from "../columns/partner-columns"
import { partnerStatuses } from "../constants/status"
import { useMediaPartners } from "../hooks/queries/use-partners"
import { usePartnerFilters } from "../hooks/use-partner-filters"
import { PartnerDateFilter } from "./partner-date-filter"

const filters = [
  {
    id: "partnerStatus",
    label: "Account status",
    allLabel: "All statuses",
    options: partnerStatuses,
  },
]

export function PartnersTable() {
  const { values, filters: requestFilters } = usePartnerFilters()
  const query = useMediaPartners({
    ...requestFilters,
    page: Math.max(1, values.partnerPage),
    limit:
      values.partnerLimit > 0 && values.partnerLimit <= 100
        ? values.partnerLimit
        : 10,
  })
  const table = useDataTable({
    columns: partnerColumns,
    data: query.data?.foundItems ?? [],
    server: { total: query.data?.count ?? 0 },
    search: { key: "partnerSearch", placeholder: "Search media partners" },
    filters,
    pageKey: "partnerPage",
    pageSizeKey: "partnerLimit",
  })
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="All Media Partners" />
      <DashboardSectionContent>
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <DataTableToolbar {...table} className="ml-auto">
            <PartnerDateFilter />
          </DataTableToolbar>
        </div>
        {query.isPending ? (
          <TableSkeleton
            columns={[
              "Media partner",
              "Partner ID",
              "Primary contact person",
              "Date joined",
              "No. of boards",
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
                title: "No media partners yet",
                description:
                  "Media partners who register on the platform will appear here.",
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
