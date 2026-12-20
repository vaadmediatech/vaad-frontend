"use client"

import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import {
  DataTableBody,
  DataTableFooter,
  useDataTable,
} from "@vaad/ui/components/data-table"
import { SectionError } from "@vaad/ui/components/section-error"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { createTableColumns } from "@vaad/ui/components/table-features"
import { TableSkeleton } from "@vaad/ui/components/table-skeleton"
import { ViewButton } from "@vaad/ui/components/view-button"
import Link from "next/link"
import { parseAsInteger, useQueryStates } from "nuqs"

import { adminRoutes } from "@/constants/navigation"

import { usePartnerBoards } from "../../hooks/queries/use-partner-registration"
import type { PartnerBoard } from "../../types"

const column = createTableColumns<PartnerBoard>()
const definitions = {
  Approved: { label: "Approved", tone: "success" },
  Pending: { label: "Pending", tone: "warning" },
  Declined: { label: "Declined", tone: "danger" },
} as const
const columns = column.columns([
  column.accessor("name", { header: "Board name" }),
  column.accessor("location", { header: "Location" }),
  column.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => (
      <StatusBadge status={getValue()} definitions={definitions} />
    ),
  }),
  column.display({
    id: "action",
    header: "Action",
    cell: ({ row }) => (
      <ViewButton
        nativeButton={false}
        render={<Link href={adminRoutes.boardDetails(row.original.boardId)} />}
        aria-label={`View ${row.original.name}`}
      />
    ),
  }),
])

export function PartnerBoards({ id }: { id: string }) {
  const [values] = useQueryStates({
    partnerBoardPage: parseAsInteger.withDefault(1),
    partnerBoardLimit: parseAsInteger.withDefault(5),
  })
  const limit =
    values.partnerBoardLimit > 0 && values.partnerBoardLimit <= 100
      ? values.partnerBoardLimit
      : 5
  const query = usePartnerBoards(
    id,
    Math.max(1, values.partnerBoardPage),
    limit
  )
  const table = useDataTable({
    columns,
    data: query.data?.foundItems ?? [],
    server: { total: query.data?.count ?? 0 },
    pageKey: "partnerBoardPage",
    pageSizeKey: "partnerBoardLimit",
    defaultPageSize: 5,
  })
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Associated boards" />
      <DashboardSectionContent>
        {query.isPending ? (
          <TableSkeleton
            columns={["Board name", "Location", "Status", "Action"]}
          />
        ) : query.isError ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : (
          <>
            <DataTableBody
              table={table.table}
              emptyState={{ title: "No associated boards" }}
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
