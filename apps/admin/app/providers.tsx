"use client"

import { SessionProvider } from "@vaad/auth/client"
import { AppProviders } from "@vaad/providers"
import type { ReactNode } from "react"

export function AdminProviders({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <AppProviders>{children}</AppProviders>
    </SessionProvider>
  )
}
