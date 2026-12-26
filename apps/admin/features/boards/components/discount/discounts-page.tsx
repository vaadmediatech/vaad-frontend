"use client"

import { formatNumber } from "@vaad/lib"
import { Button } from "@vaad/ui/components/button"
import {
  DashboardPageHeader,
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
import {
  MetricCard,
  MetricCardsSkeleton,
} from "@vaad/ui/components/metric-card"
import { SectionError } from "@vaad/ui/components/section-error"
import { TableSkeleton } from "@vaad/ui/components/table-skeleton"
import { useDebouncedSearch } from "@vaad/ui/hooks/use-debounced-search"
import { PlusIcon } from "lucide-react"
import Link from "next/link"
import {
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
  useQueryStates,
} from "nuqs"

import { adminRoutes } from "@/constants/navigation"
import { discountColumns } from "@/features/boards/columns/discount-columns"
import {
  useDiscounts,
  useDiscountStats,
} from "@/features/boards/hooks/queries/use-discounts"

const parsers = {
  discountPage: parseAsInteger.withDefault(1),
  discountLimit: parseAsInteger.withDefault(10),
  discountSearch: parseAsString.withDefault(""),
  discountStatus: parseAsStringLiteral(["ACTIVE", "INACTIVE", "EXPIRED"]),
}

const filters = [
  {
    id: "discountStatus",
    label: "Status",
    allLabel: "All statuses",
    options: [
      { value: "ACTIVE", label: "Active" },
      { value: "INACTIVE", label: "Inactive" },
      { value: "EXPIRED", label: "Expired" },
    ],
  },
]

function AddDiscountButton() {
  return (
    <Button
      nativeButton={false}
      render={<Link href={adminRoutes.createDiscount} />}
    >
      <PlusIcon /> Add discount
    </Button>
  )
}

function DiscountMetrics() {
  const query = useDiscountStats()
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionContent>
        {query.isPending ? (
          <MetricCardsSkeleton count={3} />
        ) : query.isError || !query.data ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-3">
            {(
              [
                ["Total discounts", query.data.total],
                ["Active discounts", query.data.active],
                ["Expired discounts", query.data.expired],
              ] as const
            ).map(([label, metric]) => (
              <MetricCard
                key={label}
                label={label}
                value={formatNumber(metric.count)}
                changePercent={metric.changePercent}
              />
            ))}
          </div>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}

function DiscountsTable() {
  const [values] = useQueryStates(parsers)
  const search = useDebouncedSearch(values.discountSearch)
  const query = useDiscounts({
    page: Math.max(1, values.discountPage),
    limit: values.discountLimit > 0 ? values.discountLimit : 10,
    search: search || undefined,
    status: values.discountStatus ?? undefined,
  })
  const table = useDataTable({
    columns: discountColumns,
    data: query.data?.foundItems ?? [],
    server: { total: query.data?.count ?? 0 },
    search: { key: "discountSearch", placeholder: "Search discounts" },
    filters,
    pageKey: "discountPage",
    pageSizeKey: "discountLimit",
  })
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader
        title="All discounts"
        className="flex flex-wrap justify-between"
        action={<DataTableToolbar {...table} />}
      />
      <DashboardSectionContent>
        {query.isPending ? (
          <TableSkeleton
            columns={[
              "Discount name",
              "Discount value",
              "Duration",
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
                title: "No discounts yet",
                description:
                  "Create a discount to offer special pricing on eligible boards.",
                actions: <AddDiscountButton />,
              }}
            />
            {query.data.foundItems.length > 0 && (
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

export function DiscountsPage() {
  return (
    <>
      <DashboardPageHeader title="Discounts" actions={<AddDiscountButton />} />
      <DiscountMetrics />
      <DiscountsTable />
    </>
  )
}
