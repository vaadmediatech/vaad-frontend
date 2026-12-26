"use client"

import { formatCurrency, formatDate } from "@vaad/lib"
import { Button } from "@vaad/ui/components/button"
import { createTableColumns } from "@vaad/ui/components/table-features"
import { ViewButton } from "@vaad/ui/components/view-button"
import { Trash2Icon } from "lucide-react"
import Link from "next/link"

import { adminRoutes } from "@/constants/navigation"

import { expenseMethodLabels } from "../constants/payment-methods"
import type { ExpenseRow } from "../types"

const column = createTableColumns<ExpenseRow>()

export function expenseColumns(onDelete: (expense: ExpenseRow) => void) {
  return column.columns([
    column.accessor("title", {
      header: "Expense",
      cell: ({ getValue }) => getValue() || "—",
    }),
    column.accessor("vendor", {
      header: "Media Partner",
      cell: ({ getValue }) => getValue()?.name || "—",
    }),
    column.accessor("amount", {
      header: "Amount",
      cell: ({ getValue }) =>
        formatCurrency(getValue(), { maximumFractionDigits: 0 }),
    }),
    column.accessor("date", {
      header: "Date",
      cell: ({ getValue }) => formatDate(getValue()),
    }),
    column.accessor("paymentMethod", {
      header: "Payment method",
      cell: ({ getValue }) => expenseMethodLabels[getValue()] ?? getValue(),
    }),
    column.display({
      id: "action",
      header: "Action",
      cell: ({ row }) => (
        <div className="flex items-center justify-start gap-1">
          <ViewButton
            nativeButton={false}
            render={
              <Link href={adminRoutes.expenseDetails(row.original.expenseId)} />
            }
            aria-label={`View ${row.original.title}`}
          />
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={`Delete ${row.original.title}`}
            onClick={() => onDelete(row.original)}
          >
            <Trash2Icon />
          </Button>
        </div>
      ),
    }),
  ])
}
