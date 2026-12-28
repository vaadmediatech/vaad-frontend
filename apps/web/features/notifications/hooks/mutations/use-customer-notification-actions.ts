"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import { customerNotificationKeys } from "../../constants/queries"
import {
  markAllCustomerNotificationsRead,
  markCustomerNotificationRead,
} from "../../services/api"

export function useCustomerNotificationActions() {
  const queryClient = useQueryClient()
  const invalidate = () =>
    Promise.all([
      queryClient.invalidateQueries({
        queryKey: customerNotificationKeys.list(),
      }),
      queryClient.invalidateQueries({
        queryKey: customerNotificationKeys.unreadCount,
      }),
    ])

  const markRead = useMutation({
    mutationFn: markCustomerNotificationRead,
    onSuccess: invalidate,
  })
  const markAllRead = useMutation({
    mutationFn: markAllCustomerNotificationsRead,
    onSuccess: invalidate,
  })

  return {
    markRead: (id: string) => markRead.mutate(id),
    markAllRead: () => markAllRead.mutate(),
  }
}
