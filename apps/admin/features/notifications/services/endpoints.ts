export const notificationEndpoints = {
  list: "/notifications/admins",
  unreadCount: "/notifications/admins/unread-count",
  markAllRead: "/notifications/admins/read-all",
  markRead: (id: string) =>
    `/notifications/admins/${encodeURIComponent(id)}/read`,
} as const
