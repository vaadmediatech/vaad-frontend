"use client"

import { formatDate } from "@vaad/lib"
import {
  DataTableBody,
  DataTableFooter,
  useDataTable,
} from "@vaad/ui/components/data-table"
import { SectionError } from "@vaad/ui/components/section-error"
import { createTableColumns } from "@vaad/ui/components/table-features"
import { TableSkeleton } from "@vaad/ui/components/table-skeleton"
import { ViewButton } from "@vaad/ui/components/view-button"
import Link from "next/link"
import { parseAsInteger, useQueryStates } from "nuqs"

import { adminRoutes } from "@/constants/navigation"

import { useWatchedBoards } from "../../hooks/queries/use-watch-boards"
import type { WatchedBoard } from "../../types"

const column = createTableColumns<WatchedBoard>()
const columns = column.columns([
  column.accessor("name", {
    header: "Billboard",
    cell: ({ getValue }) => getValue() || "Deleted board",
  }),
  column.accessor("location", {
    header: "Location",
    cell: ({ getValue }) => getValue() || "—",
  }),
  column.accessor("type", {
    header: "Type",
    cell: ({ getValue }) => getValue() || "—",
  }),
  column.accessor("lastViewedAt", {
    header: "Last viewed",
    cell: ({ getValue }) => (getValue() ? formatDate(getValue()) : "—"),
  }),
  column.display({
    id: "action",
    header: "Action",
    cell: ({ row }) =>
      row.original.name ? (
        <ViewButton
          nativeButton={false}
          render={
            <Link href={adminRoutes.boardDetails(row.original.billboardId)} />
          }
          aria-label={`View board ${row.original.name}`}
        />
      ) : (
        <ViewButton disabled aria-label="Board deleted" />
      ),
  }),
])

export function WatchedBoardsTable({ id }: { id: string }) {
  const [values] = useQueryStates({
    watchedPage: parseAsInteger.withDefault(1),
    watchedLimit: parseAsInteger.withDefault(7),
  })
  const query = useWatchedBoards(
    id,
    Math.max(1, values.watchedPage),
    values.watchedLimit > 0 && values.watchedLimit <= 100
      ? values.watchedLimit
      : 7
  )
  const table = useDataTable({
    columns,
    data: query.data?.foundItems ?? [],
    server: { total: query.data?.count ?? 0 },
    pageKey: "watchedPage",
    pageSizeKey: "watchedLimit",
    defaultPageSize: 7,
  })
  return (
    <section className="min-w-0 rounded-lg border border-(--color-divider) bg-card p-4">
      {query.isPending ? (
        <TableSkeleton
          columns={["Billboard", "Location", "Type", "Last viewed", "Action"]}
        />
      ) : query.isError ? (
        <SectionError onRetry={() => void query.refetch()} />
      ) : (
        <>
          <DataTableBody
            table={table.table}
            emptyState={{ title: "No watched boards" }}
          />
          {!!query.data.foundItems.length && (
            <div className="mt-4">
              <DataTableFooter {...table} />
            </div>
          )}
        </>
      )}
    </section>
  )
}
