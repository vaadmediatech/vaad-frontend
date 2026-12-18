"use client"

import { useEffect } from "react"

/** Calls onReset after the delay while active, cancelling the timer on cleanup. */
export function useAutoReset({
  active,
  onReset,
  delay = 2000,
}: {
  active: boolean
  onReset: () => void
  delay?: number
}) {
  useEffect(() => {
    if (!active) return
    const timer = setTimeout(onReset, delay)
    return () => clearTimeout(timer)
  }, [active, onReset, delay])
}
