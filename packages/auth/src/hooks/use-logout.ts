"use client"

import { useQueryClient } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"
import type { Route } from "next"
import { useRouter } from "next/navigation"
import { signOut } from "next-auth/react"
import { useRef, useState } from "react"

import { logoutSession } from "../client/logout"

export function useLogout({ loginHref }: { loginHref: Route }) {
  const queryClient = useQueryClient()
  const router = useRouter()
  const inFlight = useRef(false)
  const [isPending, setPending] = useState(false)
  async function logout() {
    if (inFlight.current) return
    inFlight.current = true
    setPending(true)
    try {
      // Allow the progress screen to paint before Auth.js invalidates the session.
      await new Promise<void>((resolve) => window.setTimeout(resolve, 1000))
      await logoutSession(
        queryClient,
        () => signOut({ redirect: false, redirectTo: loginHref }),
        new URL(loginHref, window.location.origin).href
      )
      router.replace(loginHref)
      router.refresh()
    } catch {
      inFlight.current = false
      setPending(false)
      toast.error("We couldn’t log you out. Please try again.")
    }
  }
  return { logout, isPending }
}
