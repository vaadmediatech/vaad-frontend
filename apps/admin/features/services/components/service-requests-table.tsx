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

import { serviceRequestColumns } from "../columns/service-request-columns"
import { mockServiceRequests } from "../data/mock-service-requests"
import { serviceRequestTypes } from "../types"

const filters = [
  {
    id: "serviceType",
    label: "Service type",
    allLabel: "All services",
    options: serviceRequestTypes.map((value) => ({ label: value, value })),
  },
]

export function ServiceRequestsTable() {
  const table = useDataTable({
    columns: serviceRequestColumns,
    data: mockServiceRequests,
    search: { key: "serviceSearch", placeholder: "Search" },
    filters,
    defaultPageSize: 10,
  })

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader
        title="All services"
        className="grid-cols-1 items-start sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
        action={<DataTableToolbar {...table} />}
      />
      <DashboardSectionContent>
        <DataTableBody
          table={table.table}
          emptyState={{
            title: "No service requests found",
            description: "Try adjusting your search or service type filter.",
          }}
        />
        {table.total > 0 && (
          <div className="mt-4">
            <DataTableFooter {...table} />
          </div>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
