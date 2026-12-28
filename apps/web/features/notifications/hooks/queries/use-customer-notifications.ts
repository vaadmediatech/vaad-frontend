"use client"

import { useQuery, useQueryClient } from "@tanstack/react-query"
import { useEffect, useRef } from "react"

import {
  customerNotificationKeys,
  notificationPollInterval,
} from "../../constants/queries"
import {
  getCustomerNotifications,
  getCustomerNotificationUnreadCount,
} from "../../services/api"

export function useCustomerNotifications(enabled: boolean) {
  const queryClient = useQueryClient()
  const previousUnreadCount = useRef<number | undefined>(undefined)
  const list = useQuery({
    queryKey: customerNotificationKeys.list(),
    queryFn: getCustomerNotifications,
    enabled,
  })
  const unreadCount = useQuery({
    queryKey: customerNotificationKeys.unreadCount,
    queryFn: getCustomerNotificationUnreadCount,
    enabled,
    refetchInterval: notificationPollInterval,
  })

  useEffect(() => {
    const nextCount = unreadCount.data?.unreadCount
    if (nextCount === undefined) return
    if (
      previousUnreadCount.current !== undefined &&
      previousUnreadCount.current !== nextCount
    )
      void queryClient.invalidateQueries({
        queryKey: customerNotificationKeys.list(),
      })
    previousUnreadCount.current = nextCount
  }, [queryClient, unreadCount.data?.unreadCount])

  return { list, unreadCount }
}
