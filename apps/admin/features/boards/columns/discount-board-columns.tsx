"use client"

import { createTableColumns } from "@vaad/ui/components/table-features"
import { ViewButton } from "@vaad/ui/components/view-button"
import { format, isValid } from "date-fns"
import Link from "next/link"

import { adminRoutes } from "@/constants/navigation"

import type { DiscountBoard } from "../types"

const column = createTableColumns<DiscountBoard>()

export const discountBoardColumns = column.columns([
  column.accessor("productType", { header: "Billboard" }),
  column.accessor("locationAddress", { header: "Location" }),
  column.accessor("mediaType", { header: "Type" }),
  column.accessor("updatedAt", {
    header: "Last updated",
    cell: ({ getValue }) => {
      const date = new Date(getValue())
      return isValid(date) ? format(date, "dd MMM yyyy") : "—"
    },
  }),
  column.display({
    id: "action",
    header: "Action",
    cell: ({ row }) => (
      <ViewButton
        nativeButton={false}
        render={<Link href={adminRoutes.boardDetails(row.original._id)} />}
        aria-label={`View ${row.original.productType || "board"}`}
      />
    ),
  }),
])
