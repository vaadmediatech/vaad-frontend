"use client"

import { createAuthenticatedApiClient, getSession } from "@vaad/auth/client"

import { env } from "@/env"
import { refreshSession } from "@/features/auth/actions"

/** Shared partner transport; feature services own endpoint paths and contracts. */
export const apiClient = createAuthenticatedApiClient(env.NEXT_PUBLIC_API_URL, {
  getSession,
  refreshSession,
})
