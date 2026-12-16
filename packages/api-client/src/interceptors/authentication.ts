import { AxiosError, type AxiosInstance } from "axios"

import { ApiError } from "../errors/api-error"
import { rejectApiError } from "../errors/normalize-api-error"
import type {
  ApiAuthentication,
  ApiErrorReporter,
  AuthenticatedRequest,
} from "../types"

/**
 * Attaches bearer tokens and coordinates renewal after a 401.
 * Retries safe reads once; replaying mutations requires explicit caller opt-in.
 */
export function attachAuthentication(
  client: AxiosInstance,
  authentication: ApiAuthentication,
  onError?: ApiErrorReporter
) {
  let refreshing: Promise<string | null> | undefined

  client.interceptors.request.use(async (request: AuthenticatedRequest) => {
    // Never send credentials through this client to an arbitrary host/path.
    const target = new URL(request.url ?? "", request.baseURL)
    const base = new URL(client.defaults.baseURL ?? "")
    if (target.origin !== base.origin) {
      throw new ApiError(
        "Cross-origin API requests are not allowed.",
        undefined,
        "INVALID_ORIGIN"
      )
    }
    if (!request.skipAuth && !request.authRetried) {
      const token = await authentication.getAccessToken()
      if (!token)
        throw new ApiError(
          "Please sign in to continue.",
          401,
          "UNAUTHENTICATED"
        )
      request.headers.set("Authorization", `Bearer ${token}`)
    }
    return request
  })

  client.interceptors.response.use(
    (response) => response,
    async (error: unknown) => {
      if (error instanceof AxiosError && error.response?.status === 401) {
        const request = error.config as AuthenticatedRequest | undefined
        if (request && !request.skipAuth && !request.authRetried) {
          refreshing ??= authentication.refreshAccessToken().finally(() => {
            refreshing = undefined
          })
          const token = await refreshing.catch((error) =>
            rejectApiError(error, onError)
          )
          const safeToReplay = ["get", "head", "options"].includes(
            request.method ?? "get"
          )
          if (token && (safeToReplay || request.retryAfterRefresh)) {
            request.authRetried = true
            request.headers.set("Authorization", `Bearer ${token}`)
            return client.request(request)
          }
        }
      }
      return rejectApiError(error, onError)
    }
  )
}
