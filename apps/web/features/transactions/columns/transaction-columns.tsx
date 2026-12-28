import { formatCurrency, formatDate } from "@vaad/lib"
import { StatusBadge } from "@vaad/ui/components/status-badge"
import { createTableColumns } from "@vaad/ui/components/table-features"
import { ViewButton } from "@vaad/ui/components/view-button"

import { transactionStatusDefinitions } from "../constants/status"
import type { CustomerTransaction } from "../types"

export function getTransactionColumns(
  onViewPayment: (orderId: string) => void
) {
  const column = createTableColumns<CustomerTransaction>()

  return column.columns([
    column.accessor("reference", { header: "Transaction ID" }),
    column.display({
      id: "board",
      header: "Board",
      cell: ({ row }) => {
        const { board, otherBoards } = row.original
        if (!board) return "—"
        return (
          <div className="space-y-0.5">
            <p className="font-medium">{board.name}</p>
            <p className="text-xs text-muted-foreground">
              {board.kind}
              {otherBoards > 0 &&
                ` + ${otherBoards} other board${otherBoards === 1 ? "" : "s"}`}
            </p>
          </div>
        )
      },
    }),
    column.accessor("date", {
      header: "Date",
      cell: ({ getValue }) => formatDate(getValue()),
    }),
    column.accessor("amount", {
      header: "Amount",
      cell: ({ getValue }) =>
        formatCurrency(getValue(), { maximumFractionDigits: 0 }),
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
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <ViewButton
          aria-label="View payment details"
          title="View payment details"
          onClick={() => onViewPayment(row.original.orderId)}
        />
      ),
    }),
  ])
}
