/** A metric compared with its value seven days earlier. */
export type MetricComparison = {
  value: number
  lastWeekValue: number
  changePercent: number | null
}

export type PaginationParams = { page?: number; limit?: number }

/** Shared pagination envelope returned by list endpoints. */
export type PaginatedResponse<T> = {
  count: number
  limit: number
  totalPages: number
  nextPage: number | null
  currentPage: number
  foundItems: T[]
}
