"use client"

import { cn } from "cn"
import type { ComponentProps, ReactNode } from "react"

import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemHeader,
  ItemMedia,
  ItemTitle,
} from "./item"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs"

export type NotificationItemProps = Omit<
  ComponentProps<"article">,
  "title" | "ref"
> & {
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
    <Item
      render={<article />}
      data-unread={unread || undefined}
      className={cn("items-start data-[unread]:bg-primary/5", className)}
      {...props}
    >
      {icon && <ItemMedia>{icon}</ItemMedia>}
      <ItemContent className="min-w-0">
        <ItemHeader className="items-start">
          <ItemTitle className="line-clamp-none min-w-0">
            <h3>{title}</h3>
          </ItemTitle>
          <div className="flex shrink-0 flex-col items-end gap-1">
            {unread &&
              (onMarkRead ? (
                <button
                  type="button"
                  aria-label="Mark notification as read"
                  onClick={onMarkRead}
                  className="flex size-5 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <span className="size-2 rounded-full bg-primary" />
                </button>
              ) : (
                <span
                  aria-label="Unread"
                  className="mt-1.5 size-2 rounded-full bg-primary"
                />
              ))}
          </div>
        </ItemHeader>
        {description && (
          <ItemDescription className="line-clamp-none">
            {description}
          </ItemDescription>
        )}
        {(actions || timestamp) && (
          <div className="flex flex-wrap items-end justify-between gap-2">
            {actions && (
              <ItemActions className="flex-wrap">{actions}</ItemActions>
            )}
            {timestamp && (
              <span className="ml-auto text-xs text-muted-foreground">
                {timestamp}
              </span>
            )}
          </div>
        )}
      </ItemContent>
    </Item>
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

export function NotificationTabs({
  value,
  onValueChange,
  tabs,
  variant = "line",
  toolbar,
  children,
}: {
  toolbar?: ReactNode
  children?: ReactNode
  value: string
  onValueChange: (value: string) => void
  tabs: NotificationTab[]
  variant?: "line" | "default"
}) {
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
