"use client"

import { formatDate } from "@vaad/lib"
import { createTableColumns } from "@vaad/ui/components/table-features"
import { ViewButton } from "@vaad/ui/components/view-button"
import Link from "next/link"

import { adminRoutes } from "@/constants/navigation"

import type { WatchBoardRow } from "../types"

const column = createTableColumns<WatchBoardRow>()

export const watchBoardColumns = column.columns([
  column.accessor("customerName", {
    header: "Customer name",
    cell: ({ row }) => row.original.customerName || row.original.email,
  }),
  column.accessor("billboardsLabel", {
    header: "Billboards viewed",
    cell: ({ row }) =>
      row.original.billboardsLabel ||
      row.original.billboards
        .map((board) => board.name)
        .filter(Boolean)
        .join(", ") ||
      "—",
  }),
  column.accessor("location", {
    header: "Location",
    cell: ({ getValue }) => getValue() || "—",
  }),
  column.accessor("watchedOn", {
    header: "Watched on",
    cell: ({ getValue }) => formatDate(getValue()),
  }),
  column.display({
    id: "action",
    header: "Action",
    cell: ({ row }) => (
      <ViewButton
        nativeButton={false}
        render={
          <Link href={adminRoutes.watchBoardDetails(row.original.customerId)} />
        }
        aria-label={`View watch details for ${row.original.customerName || row.original.email}`}
      />
    ),
  }),
])
