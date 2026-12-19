"use client"

import { BellIcon } from "lucide-react"
import type { Route } from "next"
import Link from "next/link"
import { type ReactNode, useState } from "react"

import { Button, buttonVariants } from "../button"
import { Popover, PopoverContent, PopoverTrigger } from "../popover"
import { StatusIndicator } from "../status-indicator"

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
  const [open, setOpen] = useState(false)
  const label = hasUnread ? "Notifications, unread updates" : "Notifications"
  const icon = (
    <span className="relative inline-flex">
      <BellIcon className="size-5" aria-hidden="true" />
      {hasUnread && (
        <StatusIndicator
          variant="destructive"
          className="absolute -top-0.5 -right-0.5 ring-2 ring-background"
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
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        aria-label={label}
        render={<Button variant="ghost" size="icon" />}
      >
        {icon}
      </PopoverTrigger>
      <PopoverContent
        align="end"
        aria-label="Notifications"
        className="w-[min(34rem,calc(100vw-2rem))] gap-0 p-0"
        onClick={(event) => {
          if (
            event.target instanceof Element &&
            event.target.closest("a[href]")
          ) {
            setOpen(false)
          }
        }}
      >
        {children}
      </PopoverContent>
    </Popover>
  )
}
