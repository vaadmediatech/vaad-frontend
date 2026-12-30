const allCustomerNotifications = ["customer-notifications"] as const

export const customerNotificationKeys = {
  all: allCustomerNotifications,
  list: (page?: number, limit?: number) =>
    page === undefined
      ? ([...allCustomerNotifications, "list"] as const)
      : ([...allCustomerNotifications, "list", page, limit] as const),
  unreadCount: [...allCustomerNotifications, "unread-count"] as const,
}

export const notificationPollInterval = 60_000
