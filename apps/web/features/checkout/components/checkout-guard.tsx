"use client"

import { SessionGate, useSession } from "@vaad/auth/client"
import type { ReactNode } from "react"

export function CheckoutGuard({
  children,
  loadingFallback = null,
}: {
  children: (userId: string) => ReactNode
  loadingFallback?: ReactNode
}) {
  const { status } = useSession()
  if (status === "loading") return loadingFallback
  return (
    <SessionGate
      audience="users"
      loginHref="/auth/login"
      renewHref="/auth/renew"
    >
      <AuthenticatedCheckoutGuard>{children}</AuthenticatedCheckoutGuard>
    </SessionGate>
  )
}

function AuthenticatedCheckoutGuard({
  children,
}: {
  children: (userId: string) => ReactNode
}) {
  const { data: session } = useSession()
  if (!session?.user?.id) return null
  return children(session.user.id)
}
