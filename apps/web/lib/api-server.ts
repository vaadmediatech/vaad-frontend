import "server-only"

import { ApiError, createApiClient } from "@vaad/api-client"

import { auth, renewSession } from "@/auth"
import { env } from "@/env"

/** Creates a request-scoped client for server actions that need user auth. */
export async function createServerApiClient() {
  let session = await auth()
  if (session?.audience !== "users" || !session.accessToken || session.error) {
    session = await renewSession()
  }
  if (session?.audience !== "users" || !session.accessToken || session.error) {
    throw new ApiError("Please sign in to continue.", 401, "UNAUTHENTICATED")
  }

  return createApiClient(
    { baseURL: env.NEXT_PUBLIC_API_URL, timeout: 12_000 },
    {
      getAccessToken: async () => session?.accessToken ?? null,
      refreshAccessToken: async () => {
        session = await renewSession()
        return session?.audience === "users" && !session.error
          ? (session.accessToken ?? null)
          : null
      },
    }
  )
}

/** Creates a request-scoped client for unauthenticated server requests. */
export function createServerPublicApiClient() {
  return createApiClient({ baseURL: env.NEXT_PUBLIC_API_URL, timeout: 12_000 })
}

/** Native fetch adapter for server reads that need Next.js cache options. */
export async function fetchServerApi<T>(
  path: string,
  init?: RequestInit & { next?: { revalidate?: number; tags?: string[] } }
): Promise<T> {
  const baseURL = env.NEXT_PUBLIC_API_URL.replace(/\/$/, "")
  const response = await fetch(`${baseURL}${path}`, init)
  if (!response.ok) {
    throw new ApiError(
      `The API request failed (${response.status}).`,
      response.status,
      `HTTP_${response.status}`
    )
  }
  return (await response.json()) as T
}
