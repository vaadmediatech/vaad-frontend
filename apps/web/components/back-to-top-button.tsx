"use client"

import { Button } from "@vaad/ui/components/button"
import { ArrowUp } from "lucide-react"

import { useScrollThreshold } from "@/hooks/use-scroll-threshold"

export function BackToTopButton() {
  const visible = useScrollThreshold(400)

  if (!visible) return null

  return (
    <Button
      type="button"
      size="icon"
      aria-label="Back to top"
      className="fixed right-5 bottom-20 z-50"
      onClick={() => {
        const reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })
      }}
    >
      <ArrowUp aria-hidden="true" />
    </Button>
  )
}
