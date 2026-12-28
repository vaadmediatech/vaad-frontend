import { apiClient } from "@/lib/api"

import type {
  CustomerNotificationList,
  MarkAllNotificationsReadResponse,
  NotificationCountResponse,
} from "../types"
import { notificationEndpoints } from "./endpoints"

export async function getCustomerNotifications() {
  return (
    await apiClient.get<CustomerNotificationList>(notificationEndpoints.list, {
      params: { page: 1, limit: 50 },
    })
  ).data
}

export async function getCustomerNotificationUnreadCount() {
  return (
    await apiClient.get<NotificationCountResponse>(
      notificationEndpoints.unreadCount
    )
  ).data
}

export async function markCustomerNotificationRead(id: string) {
  return (
    await apiClient.patch<NotificationCountResponse>(
      notificationEndpoints.markRead(id)
    )
  ).data
}

export async function markAllCustomerNotificationsRead() {
  return (
    await apiClient.patch<MarkAllNotificationsReadResponse>(
      notificationEndpoints.markAllRead
    )
  ).data
}
