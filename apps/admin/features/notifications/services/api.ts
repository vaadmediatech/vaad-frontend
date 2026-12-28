import { apiClient } from "@/lib/api"

import type {
  AdminNotificationList,
  MarkAllNotificationsReadResponse,
  NotificationCountResponse,
} from "../types"
import { notificationEndpoints } from "./endpoints"

export async function getAdminNotifications() {
  return (
    await apiClient.get<AdminNotificationList>(notificationEndpoints.list, {
      params: { page: 1, limit: 50 },
    })
  ).data
}

export async function getAdminNotificationUnreadCount() {
  return (
    await apiClient.get<NotificationCountResponse>(
      notificationEndpoints.unreadCount
    )
  ).data
}

export async function markAdminNotificationRead(id: string) {
  return (
    await apiClient.patch<NotificationCountResponse>(
      notificationEndpoints.markRead(id)
    )
  ).data
}

export async function markAllAdminNotificationsRead() {
  return (
    await apiClient.patch<MarkAllNotificationsReadResponse>(
      notificationEndpoints.markAllRead
    )
  ).data
}
