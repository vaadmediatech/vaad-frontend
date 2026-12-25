import { apiClient } from "@/lib/api"

import type {
  DeleteSubscriberResponse,
  SubscriptionFilters,
  SubscriptionList,
  SubscriptionParams,
  SubscriptionStats,
} from "../types"
import { subscriptionEndpoints } from "./endpoints"

export async function getSubscriptions(params: SubscriptionParams) {
  return (
    await apiClient.get<SubscriptionList>(subscriptionEndpoints.list, {
      params,
    })
  ).data
}

export async function getSubscriptionStats() {
  return (await apiClient.get<SubscriptionStats>(subscriptionEndpoints.stats))
    .data
}

export async function exportSubscriptions(params: SubscriptionFilters) {
  return (
    await apiClient.get<Blob>(subscriptionEndpoints.export, {
      params,
      responseType: "blob",
    })
  ).data
}

export async function deleteSubscriber(id: string) {
  return (
    await apiClient.delete<DeleteSubscriberResponse>(
      subscriptionEndpoints.detail(id)
    )
  ).data
}
