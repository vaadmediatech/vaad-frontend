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
import { useDebouncedSearch } from "@vaad/ui/hooks/use-debounced-search"
import {
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
  useQueryStates,
} from "nuqs"

import { serviceRequestColumns } from "../columns/service-request-columns"
import { useServiceRequests } from "../hooks/queries/use-service-requests"
import { serviceRequestTypes } from "../types"

const parsers = {
  servicePage: parseAsInteger.withDefault(1),
  serviceLimit: parseAsInteger.withDefault(10),
  serviceSearch: parseAsString.withDefault(""),
  serviceType: parseAsStringLiteral(serviceRequestTypes),
}

const filters = [
  {
    id: "serviceType",
    label: "Service type",
    allLabel: "All services",
    options: [
      { value: "PRINT", label: "Print" },
      { value: "RADIO", label: "Radio" },
      { value: "TELEVISION", label: "Television" },
      { value: "DIGITAL_MARKETING", label: "Digital Marketing" },
      { value: "ARCON_VETTING", label: "ARCON vetting" },
    ],
  },
]

export function ServiceRequestsTable() {
  const [values] = useQueryStates(parsers, {
    history: "replace",
    shallow: true,
  })
  const search = useDebouncedSearch(values.serviceSearch)
  const query = useServiceRequests({
    page: Math.max(1, values.servicePage),
    limit: values.serviceLimit > 0 ? values.serviceLimit : 10,
    search: search || undefined,
    serviceType: values.serviceType ?? undefined,
  })
  const table = useDataTable({
    columns: serviceRequestColumns,
    data: query.data?.foundItems ?? [],
    server: { total: query.data?.count ?? 0 },
    search: { key: "serviceSearch", placeholder: "Search" },
    filters,
    pageKey: "servicePage",
    pageSizeKey: "serviceLimit",
  })

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader
        title="All services"
        className="flex flex-wrap justify-between"
        action={<DataTableToolbar {...table} />}
      />
      <DashboardSectionContent>
        {query.isPending ? (
          <TableSkeleton
            columns={[
              "Name",
              "Email address",
              "Date",
              "Service type",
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
                title: "No service requests found",
                description: table.total
                  ? "Try adjusting your search or service type filter."
                  : "New service requests will appear here.",
              }}
            />
            {table.total > 0 && (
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
