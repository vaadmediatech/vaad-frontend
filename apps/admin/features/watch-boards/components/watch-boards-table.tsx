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

import { watchBoardColumns } from "../columns/watch-board-columns"
import { useWatchBoards } from "../hooks/queries/use-watch-boards"
import { useWatchBoardFilterState } from "../hooks/use-watch-board-filters"
import { WatchBoardFilters } from "./watch-board-filters"

export function WatchBoardsTable() {
  const { values } = useWatchBoardFilterState()
  const search = useDebouncedSearch(values.watchSearch)
  const query = useWatchBoards({
    page: Math.max(1, values.watchPage),
    limit:
      values.watchLimit > 0 && values.watchLimit <= 100
        ? values.watchLimit
        : 10,
    search: search || undefined,
    billboardId: values.watchBoard || undefined,
    state: values.watchState || undefined,
    city: values.watchCity || undefined,
    from: values.watchFrom || undefined,
    to: values.watchTo || undefined,
  })
  const resultsTable = useDataTable({
    columns: watchBoardColumns,
    data: query.data?.foundItems ?? [],
    server: { total: query.data?.count ?? 0 },
    search: { key: "watchSearch", placeholder: "Search" },
    pageKey: "watchPage",
    pageSizeKey: "watchLimit",
  })
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Watch Boards" />
      <DashboardSectionContent>
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <DataTableToolbar {...resultsTable} className="ml-auto">
            <WatchBoardFilters />
          </DataTableToolbar>
        </div>
        {query.isPending ? (
          <TableSkeleton
            columns={[
              "Customer name",
              "Billboards viewed",
              "Location",
              "Watched on",
              "Action",
            ]}
          />
        ) : query.isError ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : (
          <>
            <DataTableBody
              table={resultsTable.table}
              emptyState={{
                title: "No watch boards found",
                description:
                  "Customers watching billboards will appear here. Try adjusting your filters.",
              }}
            />
            {!!query.data.foundItems.length && (
              <div className="mt-4">
                <DataTableFooter {...resultsTable} />
              </div>
            )}
          </>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
