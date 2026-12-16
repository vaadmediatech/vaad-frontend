"use client"

import { cn } from "cn"
import type { ComponentProps, ReactNode } from "react"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs"

export type NotificationItemProps = Omit<ComponentProps<"article">, "title"> & {
  title: ReactNode
  description?: ReactNode
  timestamp?: ReactNode
  icon?: ReactNode
  unread?: boolean
  actions?: ReactNode
  onMarkRead?: () => void
}

export function NotificationItem({
  title,
  description,
  timestamp,
  icon,
  unread = false,
  actions,
  onMarkRead,
  className,
  ...props
}: NotificationItemProps) {
  return (
    <article
      data-unread={unread || undefined}
      className={cn(
        "flex gap-3 rounded-lg px-4 py-3 data-unread:bg-primary/5",
        className
      )}
      {...props}
    >
      {icon && <div className="shrink-0">{icon}</div>}
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-sm font-medium text-foreground">{title}</h3>
          {unread &&
            (onMarkRead ? (
              <button
                type="button"
                aria-label="Mark notification as read"
                onClick={onMarkRead}
                className="flex size-5 shrink-0 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-ring"
              >
                <span className="size-2 rounded-full bg-primary" />
              </button>
            ) : (
              <span
                aria-label="Unread"
                className="mt-1.5 size-2 shrink-0 rounded-full bg-primary"
              />
            ))}
        </div>
        <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          {description && (
            <div className="min-w-0 text-sm text-muted-foreground">
              {description}
            </div>
          )}
          {timestamp && (
            <span className="text-xs text-muted-foreground">{timestamp}</span>
          )}
        </div>
        {actions && <div className="mt-2 flex flex-wrap gap-2">{actions}</div>}
      </div>
    </article>
  )
}

export function NotificationList({
  children,
  empty,
  className,
  ...props
}: ComponentProps<"div"> & { empty?: ReactNode }) {
  return (
    <div className={cn("flex flex-col gap-2", className)} {...props}>
      {children ?? empty}
    </div>
  )
}

export function NotificationHeader({
  title = "Notifications",
  description,
  action,
  className,
  ...props
}: Omit<ComponentProps<"header">, "title"> & {
  title?: ReactNode
  description?: ReactNode
  action?: ReactNode
}) {
  return (
    <header
      className={cn("flex items-start justify-between gap-3", className)}
      {...props}
    >
      <div>
        <h2 className="text-lg font-semibold">{title}</h2>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {action}
    </header>
  )
}

export type NotificationTab = { value: string; label: string; count?: number }

export type NotificationTabsProps = {
  value: string
  onValueChange: (value: string) => void
  tabs: NotificationTab[]
  variant?: "line" | "default"
  toolbar?: ReactNode
  children?: ReactNode
}

export function NotificationTabs({
  value,
  onValueChange,
  tabs,
  variant = "line",
  toolbar,
  children,
}: NotificationTabsProps) {
  return (
    <Tabs value={value} onValueChange={(next) => onValueChange(String(next))}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <TabsList variant={variant}>
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
              {tab.count != null && ` (${tab.count})`}
            </TabsTrigger>
          ))}
        </TabsList>
        {toolbar}
      </div>
      {children && (
        <TabsContent value={value} className="pt-4">
          {children}
        </TabsContent>
      )}
    </Tabs>
  )
}

export function NotificationFilter({
  value,
  onValueChange,
  options,
  label = "Filter",
}: {
  value: string
  onValueChange: (value: string) => void
  options: { value: string; label: string }[]
  label?: string
}) {
  return (
    <Select
      value={value}
      onValueChange={(next) => next != null && onValueChange(next)}
    >
      <SelectTrigger aria-label={label}>
        <SelectValue>
          {options.find((option) => option.value === value)?.label ?? label}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
