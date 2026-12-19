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

import { customerColumns } from "../columns/customer-columns"
import { customerStatuses } from "../constants/status"
import { useCustomers } from "../hooks/queries/use-customers"
import { useCustomerFilters } from "../hooks/use-customer-filters"
import { CustomerDateFilter } from "./customer-date-filter"

const filters = [
  {
    id: "customerStatus",
    label: "Customer status",
    allLabel: "All statuses",
    options: customerStatuses,
  },
]

export function CustomersTable() {
  const { values, filters: requestFilters } = useCustomerFilters()
  const query = useCustomers({
    ...requestFilters,
    page: Math.max(1, values.customerPage),
    limit:
      values.customerLimit > 0 && values.customerLimit <= 100
        ? values.customerLimit
        : 10,
  })
  const table = useDataTable({
    columns: customerColumns,
    data: query.data?.foundItems ?? [],
    server: { total: query.data?.count ?? 0 },
    search: { key: "customerSearch", placeholder: "Search customers" },
    filters,
    pageKey: "customerPage",
    pageSizeKey: "customerLimit",
  })
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Customers" />
      <DashboardSectionContent>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <DataTableToolbar {...table} className="ml-auto">
            <CustomerDateFilter />
          </DataTableToolbar>
        </div>
        {query.isPending ? (
          <TableSkeleton
            columns={[
              "Customer name",
              "Email address",
              "Phone number",
              "Total bookings",
              "Date joined",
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
                title: "No customers found",
                description:
                  "Customers will appear here when they register, or try adjusting your filters.",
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
