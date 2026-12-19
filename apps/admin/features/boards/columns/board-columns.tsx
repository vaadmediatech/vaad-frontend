"use client"

import { Button } from "@vaad/ui/components/button"
import { createTableColumns } from "@vaad/ui/components/table-features"
import { EyeIcon } from "lucide-react"
import Link from "next/link"

import { adminRoutes } from "@/constants/navigation"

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
    cell: ({ row }) => (
      <Button
        variant="ghost"
        size="icon-sm"
        nativeButton={false}
        render={<Link href={adminRoutes.boardDetails(row.original._id)} />}
        aria-label={`View ${row.original.productType}`}
      >
        <EyeIcon />
      </Button>
    ),
  }),
])
