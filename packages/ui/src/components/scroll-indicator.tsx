"use client"

import { cn } from "cn"
import { ArrowDownIcon } from "lucide-react"
import { type ReactNode, useEffect, useRef, useState } from "react"

import { Button } from "./button"

/** A scrollable region with a button indicating more content below. */
export function ScrollIndicator({
  animated = false,
  children,
  className,
  label,
  side = "middle",
}: {
  animated?: boolean
  children: ReactNode
  className?: string
  label: string
  side?: "left" | "middle" | "right"
}) {
  const viewport = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const [hasMore, setHasMore] = useState(false)

  useEffect(() => {
    const element = viewport.current
    const inner = content.current
    if (!element || !inner) return

    function update() {
      if (!element) return
      setHasMore(
        element.scrollHeight - element.clientHeight - element.scrollTop > 8
      )
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(element)
    observer.observe(inner)
    element.addEventListener("scroll", update, { passive: true })
    return () => {
      observer.disconnect()
      element.removeEventListener("scroll", update)
    }
  }, [])

  function scrollDown() {
    const element = viewport.current
    if (!element) return
    element.focus({ preventScroll: true })
    element.scrollBy({
      top: Math.max(1, element.clientHeight * 0.8),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    })
  }

  return (
    <div className="relative min-h-0">
      <div
        ref={viewport}
        role="region"
        aria-label={label}
        tabIndex={0}
        className={cn(
          "overflow-y-auto overscroll-contain p-1 outline-none focus-visible:ring-2 focus-visible:ring-ring",
          className
        )}
      >
        <div ref={content}>{children}</div>
      </div>
      {hasMore && (
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          className={cn(
            "absolute bottom-3 rounded-full bg-popover text-popover-foreground shadow-md",
            side === "left" && "left-3",
            side === "middle" && "left-1/2 -translate-x-1/2",
            side === "right" && "right-3",
            animated && "motion-safe:animate-bounce"
          )}
          aria-label="Scroll down"
          onClick={scrollDown}
        >
          <ArrowDownIcon />
        </Button>
      )}
    </div>
  )
}
