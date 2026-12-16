"use client"

import { buttonVariants } from "@vaad/ui/components/button"
import { NotificationPage } from "@vaad/ui/components/notification-views"
import Link from "next/link"

import {
  type AdminNotification,
  useNotifications,
} from "./notification-provider"

export const notificationFilters = [
  { value: "booking", label: "Bookings" },
  { value: "payment", label: "Payments" },
  { value: "campaign", label: "Campaigns" },
  { value: "board", label: "Boards" },
]

export function renderNotificationAction(
  item: AdminNotification,
  markRead: () => void
) {
  return (
    <Link
      href={item.href}
      onClick={markRead}
      className={buttonVariants({ size: "sm" })}
    >
      {item.category === "booking"
        ? "View bookings"
        : item.category === "payment"
          ? "View revenue"
          : "View details"}
    </Link>
  )
}

export function NotificationsPage() {
  const { items, markRead, markAllRead } = useNotifications()
  return (
    <NotificationPage
      items={items}
      onMarkRead={markRead}
      onMarkAllRead={markAllRead}
      filters={notificationFilters}
      renderAction={renderNotificationAction}
    />
  )
}
