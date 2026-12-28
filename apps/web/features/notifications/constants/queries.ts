const allCustomerNotifications = ["customer-notifications"] as const

export const customerNotificationKeys = {
  all: allCustomerNotifications,
  list: () => [...allCustomerNotifications, "list"] as const,
  unreadCount: [...allCustomerNotifications, "unread-count"] as const,
}

export const notificationPollInterval = 60_000
