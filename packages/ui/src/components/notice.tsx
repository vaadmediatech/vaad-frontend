"use client"

import { Badge } from "@vaad/ui/components/badge"
import { Button } from "@vaad/ui/components/button"
import { cn } from "cn"
import { ChevronDown, ChevronUp, X } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import * as React from "react"

export type NoticeProps = React.ComponentProps<typeof motion.div> & {
  open: boolean
  variant?: "default" | "compact"
}

function Notice({
  open,
  children,
  className,
  variant = "default",
  ...props
}: NoticeProps) {
  const reducedMotion = useReducedMotion()

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: reducedMotion ? 0 : 0.2, ease: "easeOut" }}
          data-slot="notice"
          className={cn(
            "w-full rounded-xl border border-border bg-card text-card-foreground shadow-sm",
            variant === "compact" ? "max-w-md p-4 sm:p-5" : "p-5 sm:p-6",
            className
          )}
          {...props}
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

export type NoticeHeaderProps = React.ComponentProps<"div"> & {
  layout?: "default" | "split"
}

function NoticeHeader({
  className,
  layout = "default",
  ...props
}: NoticeHeaderProps) {
  return (
    <div
      data-slot="notice-header"
      className={cn(
        layout === "split"
          ? "grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3"
          : "flex items-start justify-between gap-3",
        className
      )}
      {...props}
    />
  )
}

export type NoticeTitleProps = React.ComponentProps<"h2"> & {
  size?: "default" | "compact"
}

function NoticeTitle({
  className,
  size = "default",
  ...props
}: NoticeTitleProps) {
  return (
    <h2
      data-slot="notice-title"
      className={cn(
        "font-semibold",
        size === "compact"
          ? "text-sm leading-snug sm:text-base"
          : "text-base leading-snug",
        className
      )}
      {...props}
    />
  )
}

function NoticeDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="notice-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function NoticeBadge({
  className,
  variant = "destructive",
  ...props
}: React.ComponentProps<typeof Badge>) {
  return (
    <Badge
      data-slot="notice-badge"
      variant={variant}
      className={cn("h-auto rounded-full px-3 py-1", className)}
      {...props}
    />
  )
}

function NoticeContent({
  open,
  id,
  className,
  children,
  ...props
}: React.ComponentProps<typeof motion.div> & { open: boolean }) {
  const reducedMotion = useReducedMotion()

  return (
    <AnimatePresence initial={false}>
      <motion.div
        id={id}
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.18, ease: "easeOut" }}
        aria-hidden={!open}
        inert={!open}
        data-slot="notice-content"
        className={cn("overflow-hidden", className)}
        {...props}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

export type NoticeActionsProps = React.ComponentProps<"div"> & {
  orientation?: "horizontal" | "vertical"
}

function NoticeActions({
  className,
  orientation = "horizontal",
  ...props
}: NoticeActionsProps) {
  return (
    <div
      data-slot="notice-actions"
      className={cn(
        "flex gap-2",
        orientation === "vertical"
          ? "flex-col items-stretch [&>*]:w-full"
          : "flex-row flex-wrap items-center",
        className
      )}
      {...props}
    />
  )
}

export type NoticeCloseProps = Omit<
  React.ComponentProps<typeof Button>,
  "children" | "variant" | "size"
> & { onClick: () => void }

function NoticeClose({
  "aria-label": ariaLabel = "Dismiss notice",
  className,
  ...props
}: NoticeCloseProps) {
  return (
    <Button
      aria-label={ariaLabel}
      data-slot="notice-close"
      nativeButton
      size="icon-sm"
      variant="ghost"
      className={cn("shrink-0 text-muted-foreground", className)}
      {...props}
    >
      <X aria-hidden="true" className="size-4" />
    </Button>
  )
}

export type NoticeToggleProps = Omit<
  React.ComponentProps<typeof Button>,
  "children" | "variant" | "size"
> & {
  expanded: boolean
  controlsId?: string
  onClick: () => void
}

function NoticeToggle({
  expanded,
  controlsId,
  onClick,
  "aria-label": ariaLabel,
  className,
  ...props
}: NoticeToggleProps) {
  const Icon = expanded ? ChevronUp : ChevronDown

  return (
    <Button
      aria-expanded={expanded}
      aria-controls={controlsId}
      aria-label={ariaLabel ?? (expanded ? "Collapse notice" : "Expand notice")}
      data-slot="notice-toggle"
      nativeButton
      onClick={onClick}
      size="icon-sm"
      variant="ghost"
      className={cn("shrink-0 text-muted-foreground", className)}
      {...props}
    >
      <Icon aria-hidden="true" />
    </Button>
  )
}

export {
  Notice,
  NoticeActions,
  NoticeBadge,
  NoticeClose,
  NoticeContent,
  NoticeDescription,
  NoticeHeader,
  NoticeTitle,
  NoticeToggle,
}
