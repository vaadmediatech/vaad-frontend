"use client"

import { createContext, type ReactNode, useContext, useState } from "react"

export type NotificationCategory = "booking" | "payment" | "campaign" | "board"

export type AdminNotification = {
  id: string
  title: string
  description: string
  timestamp: string
  category: NotificationCategory
  unread: boolean
  href: "/bookings" | "/transactions/revenue" | "/boards"
}

// Preview data until the notification API contract is available.
const initialNotifications: AdminNotification[] = [
  {
    id: "1",
    title: "New booking request",
    description:
      "A booking request was submitted for Lekki Phase 1 — BK-001284.",
    timestamp: "4 mins ago",
    category: "booking",
    unread: true,
    href: "/bookings",
  },
  {
    id: "2",
    title: "Payment received",
    description: "Payment of ₦850,000 received for booking BK-001276.",
    timestamp: "9:30 AM",
    category: "payment",
    unread: true,
    href: "/transactions/revenue",
  },
  {
    id: "3",
    title: "Campaign is now live",
    description: "Campaign CMP-0021 has been marked as live.",
    timestamp: "Yesterday",
    category: "campaign",
    unread: false,
    href: "/bookings",
  },
  {
    id: "4",
    title: "Billboard availability update",
    description: "A watched billboard is now available for booking.",
    timestamp: "17 Oct 2026",
    category: "board",
    unread: false,
    href: "/boards",
  },
  {
    id: "5",
    title: "Billboard availability update",
    description: "A watched board in Ikeja is now available.",
    timestamp: "16 Oct 2026",
    category: "board",
    unread: false,
    href: "/boards",
  },
  {
    id: "6",
    title: "Payment received",
    description: "A payment was received for booking BK-001240.",
    timestamp: "15 Oct 2026",
    category: "payment",
    unread: false,
    href: "/transactions/revenue",
  },
]

type NotificationContextValue = {
  items: AdminNotification[]
  unreadCount: number
  markRead: (id: string) => void
  markAllRead: () => void
}

const NotificationContext = createContext<NotificationContextValue | null>(null)

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState(initialNotifications)
  return (
    <NotificationContext.Provider
      value={{
        items,
        unreadCount: items.filter((item) => item.unread).length,
        markRead: (id) =>
          setItems((previous) =>
            previous.map((item) =>
              item.id === id ? { ...item, unread: false } : item
            )
          ),
        markAllRead: () =>
          setItems((previous) =>
            previous.map((item) => ({ ...item, unread: false }))
          ),
      }}
    >
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotifications() {
  const context = useContext(NotificationContext)
  if (!context)
    throw new Error("useNotifications must be used inside NotificationProvider")
  return context
}
