"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import { adminNotificationKeys } from "../../constants/queries"
import {
  markAdminNotificationRead,
  markAllAdminNotificationsRead,
} from "../../services/api"

export function useAdminNotificationActions() {
  const queryClient = useQueryClient()
  const invalidate = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: adminNotificationKeys.list() }),
      queryClient.invalidateQueries({
        queryKey: adminNotificationKeys.unreadCount,
      }),
    ])

  const markRead = useMutation({
    mutationFn: markAdminNotificationRead,
    onSuccess: invalidate,
  })
  const markAllRead = useMutation({
    mutationFn: markAllAdminNotificationsRead,
    onSuccess: invalidate,
  })

  return {
    markRead: (id: string) => markRead.mutate(id),
    markAllRead: () => markAllRead.mutate(),
  }
}
