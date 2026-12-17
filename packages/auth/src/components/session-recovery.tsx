"use client"

import { Button } from "@vaad/ui/components/button"
import { Loading } from "@vaad/ui/components/loading"
import { Logo } from "@vaad/ui/components/logo"
import type { Route } from "next"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

import { useAuthDestination } from "../hooks/use-auth-destination"
import { useSessionRecovery } from "../hooks/use-session-recovery"
import { createLoginHref } from "../lib/auth-destination"
import { getSessionState } from "../lib/session-state"
import type { AuthAudience } from "../types"

export type SessionRecoveryProps = {
  audience: AuthAudience
  loginHref: Route
  redirectTo: Route
}

export function SessionRecovery({
  audience,
  loginHref,
  redirectTo,
}: SessionRecoveryProps) {
  const recovery = useSessionRecovery()
  const { destination } = useAuthDestination(redirectTo)
  const router = useRouter()
  const state = getSessionState(recovery.data ?? null, audience)

  useEffect(() => {
    if (!recovery.isSuccess || recovery.isFetching) return
    if (state === "authenticated") {
      router.replace(destination)
      router.refresh()
    }
    if (state === "expired")
      router.replace(createLoginHref(loginHref, destination))
  }, [
    recovery.isSuccess,
    recovery.isFetching,
    state,
    router,
    destination,
    loginHref,
  ])
  const failed =
    !recovery.isFetching &&
    (recovery.isError ||
      (recovery.isSuccess &&
        (state === "unavailable" || state === "renewable")))

  return (
    <div className="w-full max-w-md text-center">
      <Logo className="mx-auto mb-12" />
      {failed ? (
        <>
          <h1 className="text-heading-3 font-semibold">
            We couldn’t renew your session
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Your session may still be recoverable. Please try again.
          </p>
          <Button className="mt-6" onClick={() => void recovery.refetch()}>
            Try again
          </Button>
        </>
      ) : (
        <Loading variant="shimmer" label="Restoring your session…" />
      )}
    </div>
  )
}
