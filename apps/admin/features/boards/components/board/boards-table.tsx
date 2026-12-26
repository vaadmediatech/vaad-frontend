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
import { boardColumns } from "@/features/boards/columns/board-columns"
import { useBoards } from "@/features/boards/hooks/queries/use-boards"

const parsers = {
  boardPage: parseAsInteger.withDefault(1),
  boardLimit: parseAsInteger.withDefault(10),
  boardSearch: parseAsString.withDefault(""),
  boardAvailability: parseAsStringLiteral(["available", "unavailable"]),
}

// TODO: Add board type options from the board creation flow's shared assets.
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

export function BoardsTable() {
  const [values] = useQueryStates(parsers)
  const search = useDebouncedSearch(values.boardSearch)

  const query = useBoards({
    page: Math.max(1, values.boardPage),
    limit: values.boardLimit > 0 ? values.boardLimit : 10,
    locationAddress: search || undefined,
    availability: values.boardAvailability
      ? [values.boardAvailability]
      : undefined,
  })
  const table = useDataTable({
    columns: boardColumns,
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
            columns={[
              "Product name",
              "Media type",
              "Location",
              "Media partner ID",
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
                title: "No boards yet",
                description: "Boards will appear here when they are added.",
                actions: (
                  <Button
                    render={<Link href={adminRoutes.createBoard} />}
                    nativeButton={false}
                  >
                    <PlusIcon /> Add board
                  </Button>
                ),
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
