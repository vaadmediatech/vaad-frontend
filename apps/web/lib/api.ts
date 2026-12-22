"use client"

import { createAuthenticatedApiClient, getSession } from "@vaad/auth/client"

import { env } from "@/env"
import { refreshSession } from "@/features/auth/actions"

/** Client-side transport for user actions requiring a session. */
export const apiClient = createAuthenticatedApiClient(env.NEXT_PUBLIC_API_URL, {
  getSession,
  refreshSession,
})
