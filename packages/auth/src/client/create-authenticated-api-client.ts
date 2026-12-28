import {
  ApiError,
  type ApiErrorReporter,
  createApiClient,
} from "@vaad/api-client"
import { toast } from "@vaad/ui/components/notify"

import type { SessionAccess } from "../types"

/**
 * Connects the Axios client to session access supplied by the consuming app.
 * Reuses the current access token and requests renewal through the session layer.
 */
export function createAuthenticatedApiClient(
  baseURL: string,
  access: SessionAccess,
  options: { onError?: ApiErrorReporter } = {}
) {
  let renewal: ReturnType<SessionAccess["getSession"]> | undefined

  async function renew() {
    renewal ??= access.refreshSession().finally(() => {
      renewal = undefined
    })
    const session = await renewal
    if (!session || session.error === "SessionExpired")
      access.onSessionExpired?.()
    if (
      session?.error === "RefreshUnavailable" ||
      session?.error === "RefreshRequired"
    )
      throw new ApiError(
        "Your session could not be renewed. Please try again.",
        undefined,
        "SESSION_UNAVAILABLE"
      )
    return session?.error ? null : (session?.accessToken ?? null)
  }

  return createApiClient(
    {
      baseURL,
      onError:
        options.onError ??
        ((error) => {
          toast.error(
            error instanceof Error
              ? error.message
              : "The request could not be completed."
          )
        }),
    },
    {
      async getAccessToken() {
        const session = await access.getSession()
        if (!session || session.error === "SessionExpired") {
          access.onSessionExpired?.()
          return null
        }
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
