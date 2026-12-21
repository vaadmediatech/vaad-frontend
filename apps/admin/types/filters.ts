/** Date filters accepted by the admin listing endpoints. */
export type AdminDateRangeFilter = {
  range?: "all" | "last7days" | "last30days"
  from?: string
  to?: string
}
