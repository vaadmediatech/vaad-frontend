"use client"

import { useDebouncedSearch } from "@vaad/ui/hooks/use-debounced-search"
import type { Route } from "next"
import Link from "next/link"
import { type ReactNode, useState } from "react"

import { Button, buttonVariants } from "../button"
import { DashboardPageHeader } from "../dashboard/dashboard-page-header"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "../dashboard/dashboard-section"
import { EmptyState } from "../empty-state"
import { PaginationControls } from "../pagination-controls"
import { PopoverClose } from "../popover"
import { ScrollArea } from "../scroll-area"
import { SearchInput } from "../search-input"
import {
  NotificationFilter,
  NotificationHeader,
  NotificationItem,
  NotificationList,
  NotificationTabs,
} from "./notification-center"
import { NotificationTray } from "./notification-tray"

export type NotificationData = {
  id: string
  title: string
  description: string
  timestamp?: ReactNode
  unread: boolean
  category?: string
  icon?: ReactNode
  action?: { href: Route; label: string }
}

export type NotificationViewProps<T extends NotificationData> = {
  items: T[]
  unreadCount?: number
  onMarkRead: (id: string) => void
  onMarkAllRead: () => void
  renderAction?: (item: T, markRead: () => void) => ReactNode
  filters?: { value: string; label: string }[]
}

export type NotificationPaginationProps = {
  page: number
  pageSize: number
  total: number
  onPageChange: (page: number) => void
  onPageSizeChange: (pageSize: number) => void
}

function NotificationCollection<T extends NotificationData>({
  items,
  onMarkRead,
  renderAction,
  filters,
  unreadCount: totalUnreadCount,
  compact = false,
}: NotificationViewProps<T> & { compact?: boolean }) {
  const [tab, setTab] = useState("all")
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("all")
  const debouncedSearch = useDebouncedSearch(search)
  const unreadCount =
    totalUnreadCount ?? items.filter((item) => item.unread).length
  const filtered = items.filter(
    (item) =>
      (tab === "all" || item.unread) &&
      (category === "all" || item.category === category) &&
      `${item.title} ${item.description}`
        .toLowerCase()
        .includes(debouncedSearch.trim().toLowerCase())
  )
  const visible = compact ? filtered.slice(0, 5) : filtered
  const list = (
    <NotificationList
      empty={
        <EmptyState
          title="No notifications"
          description="There are no notifications to display."
        />
      }
    >
      {visible.length
        ? visible.map((item) => (
            <NotificationItem
              key={item.id}
              title={item.title}
              description={item.description}
              timestamp={item.timestamp}
              icon={item.icon}
              unread={item.unread}
              onMarkRead={() => onMarkRead(item.id)}
              actions={
                renderAction?.(item, () => onMarkRead(item.id)) ??
                (item.action ? (
                  <Link
                    href={item.action.href}
                    onClick={() => onMarkRead(item.id)}
                    className={buttonVariants({ size: "sm" })}
                  >
                    {item.action.label}
                  </Link>
                ) : undefined)
              }
            />
          ))
        : null}
    </NotificationList>
  )
  return (
    <NotificationTabs
      value={tab}
      onValueChange={setTab}
      tabs={[
        { value: "all", label: "All notifications" },
        { value: "unread", label: "Unread", count: unreadCount },
      ]}
      toolbar={
        !compact && (
          <div className="flex flex-wrap gap-2">
            <SearchInput
              placeholder="Search notifications"
              value={search}
              onValueChange={setSearch}
            />
            {!!filters?.length && (
              <NotificationFilter
                value={category}
                onValueChange={setCategory}
                options={[{ value: "all", label: "All types" }, ...filters]}
              />
            )}
          </div>
        )
      }
    >
      {compact ? (
        <ScrollArea className="[&_[data-slot=scroll-area-viewport]]:max-h-[min(24rem,55vh)]">
          {list}
        </ScrollArea>
      ) : (
        list
      )}
    </NotificationTabs>
  )
}

function MarkAllRead({
  disabled,
  onClick,
}: {
  disabled: boolean
  onClick: () => void
}) {
  return (
    <Button
      variant="link"
      size="sm"
      className="h-auto"
      disabled={disabled}
      onClick={onClick}
    >
      Mark all as read
    </Button>
  )
}

/** Shared notification popover. The caller supplies data, actions and navigation. */
export function NotificationPopover<
  T extends NotificationData,
  R extends string,
>({
  viewAllHref,
  ...props
}: NotificationViewProps<T> & { viewAllHref: Route<R> }) {
  const hasUnread =
    (props.unreadCount ?? props.items.filter((item) => item.unread).length) > 0
  return (
    <NotificationTray hasUnread={hasUnread}>
      <div className="flex flex-col gap-3 px-4 py-6">
        <NotificationHeader
          title="Notification"
          action={
            <MarkAllRead disabled={!hasUnread} onClick={props.onMarkAllRead} />
          }
        />
        <NotificationCollection {...props} compact />
        <PopoverClose
          nativeButton={false}
          render={<Link href={viewAllHref} />}
          className="self-center"
        >
          <span className="text-sm font-medium text-primary hover:underline">
            View all
          </span>
        </PopoverClose>
      </div>
    </NotificationTray>
  )
}

/** Shared full-page view for the same notification data and callbacks. */
export function NotificationPage<T extends NotificationData>({
  title = "Notifications & Updates",
  pagination,
  ...props
}: NotificationViewProps<T> & {
  title?: string
  pagination?: NotificationPaginationProps
}) {
  return (
    <>
      <DashboardPageHeader title={title} />
      <DashboardSection variant="outlined">
        <DashboardSectionHeader
          title="Notifications"
          action={
            <MarkAllRead
              disabled={!props.items.some((item) => item.unread)}
              onClick={props.onMarkAllRead}
            />
          }
        />
        <DashboardSectionContent>
          <NotificationCollection {...props} />
          {pagination && (
            <PaginationControls
              className="mt-6"
              page={pagination.page}
              pageSize={pagination.pageSize}
              total={pagination.total}
              onPageChange={pagination.onPageChange}
              onPageSizeChange={pagination.onPageSizeChange}
              pageSizes={[10, 20, 50]}
            />
          )}
        </DashboardSectionContent>
      </DashboardSection>
    </>
  )
}
