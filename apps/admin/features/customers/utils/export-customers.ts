import type { ExportCustomersValues } from "../schemas/export-customers"
import type { CustomerFilters } from "../types"

export const defaultCustomerExport: ExportCustomersValues = {
  scope: "all",
  range: "all",
  status: "all",
  from: "",
  to: "",
}

export function customerExportParams(
  values: ExportCustomersValues,
  current: CustomerFilters
): CustomerFilters {
  return {
    search: values.scope === "current" ? current.search : undefined,
    status: values.status === "all" ? undefined : values.status,
    range: values.range === "custom" ? undefined : values.range,
    from: values.range === "custom" ? values.from : undefined,
    to: values.range === "custom" ? values.to : undefined,
  }
}
