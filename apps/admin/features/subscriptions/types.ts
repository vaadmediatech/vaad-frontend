import type {
  MetricComparison,
  PaginatedResponse,
  PaginationParams,
} from "@vaad/types"

import type { AdminDateRangeFilter } from "@/types/filters"

import type { SubscriptionStatus } from "./constants/status"

export type Subscriber = {
  subscriberId: string
  email: string
  dateSubscribed: string
  status: SubscriptionStatus
  unsubscribedAt: string | null
}

export type SubscriptionFilters = AdminDateRangeFilter & {
  search?: string
  status?: SubscriptionStatus
}

export type SubscriptionParams = PaginationParams & SubscriptionFilters

export type SubscriptionStats = Record<
  "totalSubscribers" | "activeSubscribers" | "expiredSubscribers",
  MetricComparison
>

export type SubscriptionList = PaginatedResponse<Subscriber>

export type DeleteSubscriberResponse = {
  subscriberId: string
  email: string
  deleted: boolean
}
