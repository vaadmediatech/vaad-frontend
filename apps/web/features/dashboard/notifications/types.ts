import type { PaginatedResponse } from "@vaad/types"

export type CustomerNotificationCategory =
  "BOOKINGS" | "PAYMENTS" | "CAMPAIGNS" | "REFERRALS"

export type CustomerNotificationAction =
  "PAY" | "VIEW_ORDER" | "VIEW_CAMPAIGN" | "RENEW" | "VIEW_REFERRALS"

export type CustomerNotificationItem = {
  notificationId: string
  type: string
  category: CustomerNotificationCategory
  title: string
  message: string
  action: CustomerNotificationAction
  entityType: string
  entityId: string
  read: boolean
  createdAt: string
}

export type CustomerNotificationList =
  PaginatedResponse<CustomerNotificationItem> & { unreadCount: number }

export type NotificationCountResponse = { unreadCount: number }

export type MarkAllNotificationsReadResponse = {
  updated: number
  unreadCount: number
}
