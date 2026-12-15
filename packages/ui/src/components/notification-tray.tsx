"use client"

import { BellIcon } from "lucide-react"
import type { Route } from "next"
import Link from "next/link"
import type { ReactNode } from "react"

import { Button, buttonVariants } from "./button"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"

export type NotificationTrayProps<T extends string = string> = {
  hasUnread?: boolean
} & (
  { href: Route<T>; children?: never } | { href?: never; children: ReactNode }
)

/** Links to notifications now, or presents caller-supplied tray content when available. */
export function NotificationTray<T extends string>({
  href,
  children,
  hasUnread = false,
}: NotificationTrayProps<T>) {
  const label = hasUnread ? "Notifications, unread updates" : "Notifications"
  const icon = (
    <span className="relative inline-flex">
      <BellIcon className="size-5" aria-hidden="true" />
      {hasUnread && (
        <span
          aria-hidden="true"
          className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-destructive ring-2 ring-background"
        />
      )}
    </span>
  )

  if (href)
    return (
      <Link
        href={href}
        aria-label={label}
        className={buttonVariants({ variant: "ghost", size: "icon" })}
      >
        {icon}
      </Link>
    )

  return (
    <Popover>
      <PopoverTrigger
        aria-label={label}
        render={<Button variant="ghost" size="icon" />}
      >
        {icon}
      </PopoverTrigger>
      <PopoverContent align="end" aria-label="Notifications">
        {children}
      </PopoverContent>
    </Popover>
  )
}
