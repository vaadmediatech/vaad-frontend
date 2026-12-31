"use client"

import type { UseQueryResult } from "@tanstack/react-query"
import type { PaginatedResponse } from "@vaad/types"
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
import type { ReactNode } from "react"

import type { Board } from "../types"
import type { createBoardColumns } from "./board-columns"

const filters = [
  {
    id: "boardAvailability",
    label: "Availability",
    allLabel: "All availability",
    options: [
      { value: "available", label: "Available" },
      { value: "unavailable", label: "Unavailable" },
    ],
  },
]

export type BoardsTableProps = {
  query: UseQueryResult<PaginatedResponse<Board>>
  columns: ReturnType<typeof createBoardColumns>
  actions: ReactNode
  emptyDescription?: string
}
export function BoardsTable({
  query,
  columns,
  actions,
  emptyDescription = "Boards will appear here when they are added.",
}: BoardsTableProps) {
  const table = useDataTable({
    columns,
    data: query.data?.foundItems ?? [],
    server: { total: query.data?.count ?? 0 },
    search: { key: "boardSearch", placeholder: "Search location" },
    filters,
    pageKey: "boardPage",
    pageSizeKey: "boardLimit",
  })

  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader
        title="All boards"
        className="flex flex-wrap justify-between"
        action={<DataTableToolbar {...table} />}
      />
      <DashboardSectionContent>
        {query.isPending ? (
          <TableSkeleton
            columns={columns.map((column) => String(column.header))}
          />
        ) : query.isError ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : (
          <>
            <DataTableBody
              table={table.table}
              emptyState={{
                title: "No boards yet",
                description: emptyDescription,
                actions,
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
