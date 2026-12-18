import type { APP_IDS } from "@vaad/constants"

export type AppId = (typeof APP_IDS)[number]

export type {
  MetricComparison,
  PaginatedResponse,
  PaginationParams,
} from "./api.js"
