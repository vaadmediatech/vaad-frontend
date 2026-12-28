export const notificationEndpoints = {
  list: "/notifications/me",
  unreadCount: "/notifications/me/unread-count",
  markAllRead: "/notifications/me/read-all",
  markRead: (id: string) => `/notifications/me/${encodeURIComponent(id)}/read`,
} as const
