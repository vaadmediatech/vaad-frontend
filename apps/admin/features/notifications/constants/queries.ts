const allAdminNotifications = ["admin-notifications"] as const

export const adminNotificationKeys = {
  all: allAdminNotifications,
  list: () => [...allAdminNotifications, "list"] as const,
  unreadCount: [...allAdminNotifications, "unread-count"] as const,
}

export const notificationPollInterval = 60_000
