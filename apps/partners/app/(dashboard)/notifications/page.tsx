"use client"

import {
  NotificationPage,
  useNotifications,
} from "@vaad/ui/components/notification"

export default function Page() {
  const { items, markRead, markAllRead } = useNotifications()
  return (
    <NotificationPage
      items={items}
      onMarkRead={markRead}
      onMarkAllRead={markAllRead}
    />
  )
}
