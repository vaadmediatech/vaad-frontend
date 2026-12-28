import type { PaginatedResponse } from "@vaad/types"

export type AdminNotificationSection =
  | "DASHBOARD"
  | "BOARDS"
  | "BOOKINGS_ORDERS"
  | "TRANSACTIONS"
  | "MEDIA_PARTNERS"
  | "CUSTOMERS"
  | "WATCH_BOARD"
  | "BLOG"
  | "SUBSCRIPTIONS"
  | "SERVICES"
  | "REFERRALS"
  | "SETTINGS"

export type AdminNotificationItem = {
  notificationId: string
  type: string
  section: AdminNotificationSection
  title: string
  message: string
  subMessage: string | null
  entityType: string | null
  entityId: string | null
  read: boolean
  createdAt: string
}

export type AdminNotificationList = PaginatedResponse<AdminNotificationItem> & {
  unreadCount: number
}

export type NotificationCountResponse = { unreadCount: number }

export type MarkAllNotificationsReadResponse = {
  updated: number
  unreadCount: number
}
