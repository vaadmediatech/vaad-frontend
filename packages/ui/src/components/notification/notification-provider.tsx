"use client"

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react"

import type { NotificationData } from "./notification-views"

type NotificationContextValue = {
  items: NotificationData[]
  unreadCount: number
  markRead: (id: string) => void
  markAllRead: () => void
}

const NotificationContext = createContext<NotificationContextValue | null>(null)

type NotificationProviderProps = { children: ReactNode } & (
  | {
      items: NotificationData[]
      unreadCount?: number
      onMarkRead: (id: string) => void
      onMarkAllRead: () => void
      initialItems?: never
    }
  | {
      initialItems: NotificationData[]
      items?: never
      unreadCount?: never
      onMarkRead?: (id: string) => void
      onMarkAllRead?: () => void
    }
)

/** Shares notification state across views. Supply controlled items for API-backed updates. */
export function NotificationProvider(props: NotificationProviderProps) {
  const [localItems, setLocalItems] = useState(props.initialItems ?? [])
  const controlled = props.items !== undefined
  const items = props.items ?? localItems
  const unreadCount =
    controlled && props.unreadCount !== undefined
      ? props.unreadCount
      : items.filter((item) => item.unread).length
  const { onMarkRead, onMarkAllRead } = props

  const markRead = useCallback(
    (id: string) => {
      if (!controlled) {
        setLocalItems((previous) =>
          previous.map((item) =>
            item.id === id ? { ...item, unread: false } : item
          )
        )
      }
      onMarkRead?.(id)
    },
    [controlled, onMarkRead]
  )

  const markAllRead = useCallback(() => {
    if (!controlled) {
      setLocalItems((previous) =>
        previous.map((item) => ({ ...item, unread: false }))
      )
    }
    onMarkAllRead?.()
  }, [controlled, onMarkAllRead])

  const value = useMemo(
    () => ({
      items,
      unreadCount,
      markRead,
      markAllRead,
    }),
    [items, unreadCount, markRead, markAllRead]
  )

  return (
    <NotificationContext.Provider value={value}>
      {props.children}
    </NotificationContext.Provider>
  )
}

export function useNotifications() {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error("useNotifications must be used inside NotificationProvider")
  }
  return context
}
