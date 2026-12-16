"use client"

import type { Route } from "next"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

/** Gives confirmed success a short readable hold before navigating. */
export function useVerificationRedirect(verified: boolean, destination: Route) {
  const router = useRouter()
  const [opening, setOpening] = useState(false)
  useEffect(() => {
    if (!verified) return
    const openingTimer = setTimeout(() => setOpening(true), 700)
    const navigationTimer = setTimeout(() => {
      router.replace(destination)
      router.refresh()
    }, 1000)
    return () => {
      clearTimeout(openingTimer)
      clearTimeout(navigationTimer)
    }
  }, [verified, destination, router])
  return opening
}
