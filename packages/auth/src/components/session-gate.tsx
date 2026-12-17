"use client"

import { Loading } from "@vaad/ui/components/loading"
import type { Route } from "next"
import { usePathname, useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { type ReactNode, useEffect } from "react"

import { createLoginHref } from "../lib/auth-destination"
import { getSessionState } from "../lib/session-state"
import type { AuthAudience } from "../types"

export type SessionGateProps = {
  audience: AuthAudience
  loginHref: Route
  renewHref: Route
  children: ReactNode
}

/** Hides protected client content and preserves the current URL when recovery is needed. */
export function SessionGate({
  audience,
  loginHref,
  renewHref,
  children,
}: SessionGateProps) {
  const { data: session, status } = useSession()
  const pathname = usePathname()
  const router = useRouter()
  const state = getSessionState(session, audience)
  useEffect(() => {
    if (status === "loading" || state === "authenticated") return
    const destination =
      window.location.pathname + window.location.search + window.location.hash
    router.replace(
      createLoginHref(state === "expired" ? loginHref : renewHref, destination)
    )
  }, [status, state, pathname, loginHref, renewHref, router])
  if (status === "loading" || state !== "authenticated")
    return <Loading variant="shimmer" label="Checking your session…" />
  return children
}
