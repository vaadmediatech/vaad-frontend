const allAdminNotifications = ["admin-notifications"] as const

export const adminNotificationKeys = {
  all: allAdminNotifications,
  list: (page?: number, limit?: number) =>
    page === undefined
      ? ([...allAdminNotifications, "list"] as const)
      : ([...allAdminNotifications, "list", page, limit] as const),
  unreadCount: [...allAdminNotifications, "unread-count"] as const,
}

export const notificationPollInterval = 60_000
