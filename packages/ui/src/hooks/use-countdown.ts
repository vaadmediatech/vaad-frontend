"use client"

import { useEffect, useState } from "react"

/** Tracks a countdown and exposes its formatted label and restart action. */
export function useCountdown(duration = 60) {
  const [remaining, setRemaining] = useState(duration)
  const [deadline, setDeadline] = useState(() => Date.now() + duration * 1000)

  useEffect(() => {
    const interval = setInterval(() => {
      const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
      setRemaining(seconds)
      if (seconds === 0) clearInterval(interval)
    }, 1000)
    return () => clearInterval(interval)
  }, [deadline])

  function restart() {
    setRemaining(duration)
    setDeadline(Date.now() + duration * 1000)
  }

  const formattedTime = `${Math.floor(remaining / 60)
    .toString()
    .padStart(2, "0")}:${(remaining % 60).toString().padStart(2, "0")}`

  return { remaining, formattedTime, isComplete: remaining === 0, restart }
}
