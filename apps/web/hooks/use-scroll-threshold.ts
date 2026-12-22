"use client"

import { useEffect, useState } from "react"

/** Returns whether the window has scrolled beyond the given pixel threshold. */
export function useScrollThreshold(threshold = 0) {
  const [exceeded, setExceeded] = useState(false)

  useEffect(() => {
    const update = () => setExceeded(window.scrollY > threshold)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [threshold])

  return exceeded
}
