"use client"

import { ApiError, type ApiErrorReporter } from "@vaad/api-client"
import { createAuthenticatedApiClient, getSession } from "@vaad/auth/client"
import { toast } from "@vaad/ui/components/notify"

import { env } from "@/env"
import { refreshSession } from "@/features/auth/actions"

const unpayableOrderMessage =
  /booking can no longer be paid|booking is already paid/i

const reportApiError: ApiErrorReporter = (error) => {
  if (
    error instanceof ApiError &&
    error.status === 400 &&
    unpayableOrderMessage.test(error.message)
  )
    return

  toast.error(
    error instanceof Error
      ? error.message
      : "The request could not be completed."
  )
}

/** Client-side transport for user actions requiring a session. */
export const apiClient = createAuthenticatedApiClient(
  env.NEXT_PUBLIC_API_URL,
  { getSession, refreshSession },
  { onError: reportApiError }
)
