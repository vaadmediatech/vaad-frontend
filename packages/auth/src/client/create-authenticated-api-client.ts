import { createApiClient } from "@vaad/api-client"
import { toast } from "@vaad/ui/components/notify"

import type { SessionAccess } from "../types"

/**
 * Connects the Axios client to session access supplied by the consuming app.
 * Reuses the current access token and requests renewal through the session layer.
 */
export function createAuthenticatedApiClient(
  baseURL: string,
  access: SessionAccess
) {
  let renewal: ReturnType<SessionAccess["getSession"]> | undefined

  async function renew() {
    renewal ??= access.refreshSession().finally(() => {
      renewal = undefined
    })
    const session = await renewal
    return session?.error ? null : (session?.accessToken ?? null)
  }

  return createApiClient(
    {
      baseURL,
      onError: (error) => {
        toast.error(
          error instanceof Error
            ? error.message
            : "The request could not be completed."
        )
      },
    },
    {
      async getAccessToken() {
        const session = await access.getSession()
        if (session?.error === "SessionExpired") return null
        if (
          session?.accessToken &&
          (session.accessTokenExpires ?? 0) > Date.now() + 30_000
        ) {
          return session.accessToken
        }
        return renew()
      },
      refreshAccessToken: renew,
    }
  )
}
