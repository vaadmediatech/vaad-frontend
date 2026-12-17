"use client"

import { createAuthenticatedApiClient, getSession } from "@vaad/auth/client"

import { env } from "@/env"
import { refreshSession } from "@/features/auth/actions"

/** Shared admin HTTP client; the auth package owns tokens and renewal. */
export const apiClient = createAuthenticatedApiClient(env.NEXT_PUBLIC_API_URL, {
  getSession,
  refreshSession,
})
