"use client"

import { useQuery, useQueryClient } from "@tanstack/react-query"
import { useEffect, useRef } from "react"

import {
  adminNotificationKeys,
  notificationPollInterval,
} from "../../constants/queries"
import {
  getAdminNotifications,
  getAdminNotificationUnreadCount,
} from "../../services/api"

export function useAdminNotifications(enabled: boolean) {
  const queryClient = useQueryClient()
  const previousUnreadCount = useRef<number | undefined>(undefined)
  const list = useQuery({
    queryKey: adminNotificationKeys.list(),
    queryFn: getAdminNotifications,
    enabled,
  })
  const unreadCount = useQuery({
    queryKey: adminNotificationKeys.unreadCount,
    queryFn: getAdminNotificationUnreadCount,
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
        queryKey: adminNotificationKeys.list(),
      })
    previousUnreadCount.current = nextCount
  }, [queryClient, unreadCount.data?.unreadCount])

  return { list, unreadCount }
}
