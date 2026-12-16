import type { NotificationData } from "@vaad/ui/components/notification-views"

export type NotificationCategory = "booking" | "payment" | "campaign" | "board"

// Preview data until the notification API contract is available.
export const initialNotifications: (NotificationData & {
  category: NotificationCategory
})[] = [
  {
    id: "1",
    title: "New booking request",
    description:
      "A booking request was submitted for Lekki Phase 1 — BK-001284.",
    timestamp: "4 mins ago",
    category: "booking",
    unread: true,
  },
  {
    id: "2",
    title: "Payment received",
    description: "Payment of ₦850,000 received for booking BK-001276.",
    timestamp: "9:30 AM",
    category: "payment",
    unread: true,
  },
  {
    id: "3",
    title: "Campaign is now live",
    description: "Campaign CMP-0021 has been marked as live.",
    timestamp: "Yesterday",
    category: "campaign",
    unread: false,
  },
  {
    id: "4",
    title: "Billboard availability update",
    description: "A watched billboard is now available for booking.",
    timestamp: "17 Oct 2026",
    category: "board",
    unread: false,
  },
  {
    id: "5",
    title: "Billboard availability update",
    description: "A watched board in Ikeja is now available.",
    timestamp: "16 Oct 2026",
    category: "board",
    unread: false,
  },
  {
    id: "6",
    title: "Payment received",
    description: "A payment was received for booking BK-001240.",
    timestamp: "15 Oct 2026",
    category: "payment",
    unread: false,
  },
]
