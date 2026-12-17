"use client"

import { buttonVariants } from "@vaad/ui/components/button"
import { useNotifications } from "@vaad/ui/components/notification-provider"
import {
  type NotificationData,
  NotificationPage,
} from "@vaad/ui/components/notification-views"
import Link from "next/link"

import { adminRoutes } from "@/constants/navigation"

export const notificationFilters = [
  { value: "booking", label: "Bookings" },
  { value: "payment", label: "Payments" },
  { value: "campaign", label: "Campaigns" },
  { value: "board", label: "Boards" },
]

export function renderNotificationAction(
  item: NotificationData,
  markRead: () => void
) {
  return (
    <Link
      href={
        item.category === "payment"
          ? adminRoutes.revenue
          : item.category === "board"
            ? adminRoutes.boards
            : adminRoutes.bookings
      }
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
