"use client"

import { createTableColumns } from "@vaad/ui/components/table-features"

import { BoardDetails } from "../components/board/board-details"
import { BoardStatusSelect } from "../components/board/board-status-select"
import type { Board } from "../types"

const column = createTableColumns<Board>()

export const boardColumns = column.columns([
  column.accessor("productType", { header: "Product name" }),
  column.accessor("mediaType", {
    header: "Media type",
    cell: ({ row }) => (
      <div>
        {row.original.mediaType}
        <p className="text-xs text-muted-foreground">
          {row.original.width} × {row.original.height} {row.original.dimension}
        </p>
      </div>
    ),
  }),
  column.accessor("locationAddress", { header: "Location" }),
  column.accessor("partnerId", { header: "Media partner ID" }),
  column.accessor("status", {
    header: "Status",
    cell: ({ row }) => <BoardStatusSelect board={row.original} />,
  }),
  column.display({
    id: "action",
    header: "Action",
    cell: ({ row }) => <BoardDetails board={row.original} />,
  }),
])
