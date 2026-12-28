"use client"

import confetti from "canvas-confetti"
import { useEffect } from "react"

const defaultColors = ["#087EAD", "#0D9BCB", "#68C6DF", "#F4C95D"]

export interface CelebrationProps {
  /** A unique key for each success event. Changing it starts one celebration. */
  eventKey: string | number | null
  colors?: string[]
  particleCount?: number
}

/** Fires a brief, decorative confetti burst for a successful user action. */
export function Celebration({
  eventKey,
  colors = defaultColors,
  particleCount = 90,
}: CelebrationProps) {
  useEffect(() => {
    if (eventKey === null) return

    void confetti({
      particleCount,
      spread: 62,
      startVelocity: 34,
      origin: { y: 0.62 },
      colors,
      disableForReducedMotion: true,
    })
  }, [colors, eventKey, particleCount])

  return null
}
