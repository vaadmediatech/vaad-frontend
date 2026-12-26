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

import { subscriptionColumns } from "../columns/subscription-columns"
import { subscriptionStatusOptions } from "../constants/status"
import { useSubscriptions } from "../hooks/queries/use-subscriptions"
import { useSubscriptionFilters } from "../hooks/use-subscription-filters"
import { SubscriptionDateFilter } from "./subscription-date-filter"

const filters = [
  {
    id: "subscriptionStatus",
    label: "Account status",
    allLabel: "All statuses",
    options: subscriptionStatusOptions,
  },
]

export function SubscriptionsTable() {
  const { values, filters: requestFilters } = useSubscriptionFilters()
  const query = useSubscriptions({
    ...requestFilters,
    page: Math.max(1, values.subscriptionPage ?? 1),
    limit:
      values.subscriptionLimit &&
      values.subscriptionLimit > 0 &&
      values.subscriptionLimit <= 100
        ? values.subscriptionLimit
        : 10,
  })
  const table = useDataTable({
    columns: subscriptionColumns,
    data: query.data?.foundItems ?? [],
    server: { total: query.data?.count ?? 0 },
    search: {
      key: "subscriptionSearch",
      placeholder: "Search subscribers",
    },
    filters,
    pageKey: "subscriptionPage",
    pageSizeKey: "subscriptionLimit",
  })
  const hasFilters =
    !!values.subscriptionSearch ||
    !!values.subscriptionStatus ||
    !!values.subscriptionFrom ||
    !!values.subscriptionTo ||
    (!!values.subscriptionRange && values.subscriptionRange !== "all")

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="All subscribers" />
      <DashboardSectionContent>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <DataTableToolbar {...table} className="ml-auto">
            <SubscriptionDateFilter />
          </DataTableToolbar>
        </div>
        {query.isPending ? (
          <TableSkeleton
            columns={["Email address", "Date subscribed", "Status", "Action"]}
          />
        ) : query.isError ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : (
          <>
            <DataTableBody
              table={table.table}
              emptyState={{
                title: hasFilters
                  ? "No subscribers found"
                  : "No subscribers yet",
                description: hasFilters
                  ? "Try adjusting your search or filters."
                  : "Newsletter subscribers will appear here when users sign up.",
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
