import type { ExportPartnersValues } from "../schemas/export-partners"
import type { PartnerExportParams, PartnerFilters } from "../types"

export const defaultPartnerExport: ExportPartnersValues = {
  scope: "all",
  range: "all",
  status: "all",
  from: "",
  to: "",
}

export function partnerExportParams(
  values: ExportPartnersValues,
  current: PartnerFilters
): PartnerExportParams {
  return {
    search: values.scope === "current" ? current.search : undefined,
    status: values.status === "all" ? undefined : values.status,
    range: values.range === "custom" ? undefined : values.range,
    from: values.range === "custom" ? values.from : undefined,
    to: values.range === "custom" ? values.to : undefined,
  }
}
