import type { PartnerIdOptionsParams, PartnerIdParams } from "../types"

export const partnerIdKeys = {
  all: ["media-partner-ids"] as const,
  list: (params: PartnerIdParams) =>
    ["media-partner-ids", "list", params] as const,
  options: (params: PartnerIdOptionsParams) =>
    ["media-partner-ids", "options", params] as const,
}
