import type { ExportTransactionsValues } from "../schemas/export-transactions"
import type { TransactionFilters } from "../types"

export const defaultTransactionExport: ExportTransactionsValues = {
  range: "all",
  from: "",
  to: "",
  status: "all",
  method: "all",
}

export function transactionExportParams(
  values: ExportTransactionsValues
): TransactionFilters {
  return {
    status: values.status === "all" ? undefined : values.status,
    method: values.method === "all" ? undefined : values.method,
    range: values.range === "custom" ? undefined : values.range,
    from: values.range === "custom" ? values.from : undefined,
    to: values.range === "custom" ? values.to : undefined,
  }
}
