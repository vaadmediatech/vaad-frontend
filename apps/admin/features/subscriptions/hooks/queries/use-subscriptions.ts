"use client"

import { useQuery } from "@tanstack/react-query"

import { subscriptionKeys } from "../../constants/queries"
import { getSubscriptions, getSubscriptionStats } from "../../services/api"
import type { SubscriptionParams } from "../../types"

export function useSubscriptions(params: SubscriptionParams) {
  return useQuery({
    queryKey: subscriptionKeys.list(params),
    queryFn: () => getSubscriptions(params),
  })
}

export function useSubscriptionStats() {
  return useQuery({
    queryKey: subscriptionKeys.stats,
    queryFn: getSubscriptionStats,
  })
}
