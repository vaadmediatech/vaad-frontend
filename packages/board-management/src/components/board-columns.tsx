"use client"

import { createTableColumns } from "@vaad/ui/components/table-features"
import { ViewButton } from "@vaad/ui/components/view-button"
import type { Route } from "next"
import Link from "next/link"
import type { ReactNode } from "react"

import type { Board } from "../types"

const column = createTableColumns<Board>()

export type BoardColumnOptions = {
  detailsHref: (id: string) => Route
  renderStatus: (board: Board) => ReactNode
  showPartnerId?: boolean
}
export function createBoardColumns({
  detailsHref,
  renderStatus,
  showPartnerId,
}: BoardColumnOptions) {
  return column.columns([
    column.accessor("productType", { header: "Product name" }),
    column.accessor("mediaType", {
      header: "Media type",
      cell: ({ row }) => (
        <div>
          {row.original.mediaType}
          <p className="text-xs text-muted-foreground">
            {row.original.width} × {row.original.height}{" "}
            {row.original.dimension}
          </p>
        </div>
      ),
    }),
    column.accessor("locationAddress", { header: "Location" }),
    ...(showPartnerId
      ? [column.accessor("partnerId", { header: "Media partner ID" })]
      : []),
    column.accessor("status", {
      header: "Status",
      cell: ({ row }) => renderStatus(row.original),
    }),
    column.display({
      id: "action",
      header: "Action",
      cell: ({ row }) => (
        <ViewButton
          nativeButton={false}
          render={<Link href={detailsHref(row.original._id)} />}
          aria-label={`View ${row.original.productType}`}
        />
      ),
    }),
  ])
}
