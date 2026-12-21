"use client"

import { formatCurrency, formatDate } from "@vaad/lib"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { createTableColumns } from "@vaad/ui/components/table-features"
import { ViewButton } from "@vaad/ui/components/view-button"
import Link from "next/link"

import { adminRoutes } from "@/constants/navigation"

import {
  transactionMethodLabels,
  transactionStatusDefinitions,
} from "../constants/status"
import type { TransactionMethod, TransactionRow } from "../types"

const column = createTableColumns<TransactionRow>()
export const transactionColumns = column.columns([
  column.accessor("reference", { header: "Transaction ID" }),
  column.accessor("customer", {
    header: "Customer name",
    cell: ({ getValue }) => getValue()?.name || getValue()?.email || "—",
  }),
  column.accessor("amount", {
    header: "Amount",
    cell: ({ getValue }) =>
      formatCurrency(getValue(), { maximumFractionDigits: 0 }),
  }),
  column.accessor("method", {
    header: "Payment method",
    cell: ({ getValue }) => {
      const method = getValue()
      return method
        ? (transactionMethodLabels[method as TransactionMethod] ?? method)
        : "—"
    },
  }),
  column.accessor("date", {
    header: "Date",
    cell: ({ getValue }) => formatDate(getValue()),
  }),
  column.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => (
      <StatusBadge
        status={getValue()}
        definitions={transactionStatusDefinitions}
      />
    ),
  }),
  column.display({
    id: "action",
    header: "Action",
    cell: ({ row }) => (
      <ViewButton
        nativeButton={false}
        render={
          <Link
            href={adminRoutes.transactionDetails(row.original.transactionId)}
          />
        }
        aria-label={`View transaction ${row.original.reference}`}
      />
    ),
  }),
])
