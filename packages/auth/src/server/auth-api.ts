import { createApiClient } from "@vaad/api-client"

import { tokenExpiry } from "../lib/token-expiry"
import { backendSessionSchema } from "../schemas/backend-session"
import type { AuthAudience, BackendSession, LoginCredentials } from "../types"
import { createRefreshCoordinator } from "./refresh-coordinator"

/** Validates the backend response and maps it to the session fields used by Auth.js. */
export function parseBackendSession(value: unknown): BackendSession {
  const { data } = backendSessionSchema.parse(value)
  return {
    profile: {
      id: data.profile._id,
      email: data.profile.email,
      name: data.profile.fullName ?? null,
    },
    ...data.tokens,
    accessTokenExpires: tokenExpiry(data.tokens.accessToken),
    refreshTokenExpires: tokenExpiry(data.tokens.refreshToken),
  }
}

/**
 * Creates login and refresh endpoint calls for one account audience.
 * This is not a client for general authenticated backend requests.
 */
export function createAuthApi(baseURL: string, audience: AuthAudience) {
  const client = createApiClient({ baseURL, timeout: 15_000 })
  const coordinateRefresh = createRefreshCoordinator()
  const coordinateVerification = createRefreshCoordinator()
  return {
    async verifyEmail(input: { token: string }) {
      return coordinateVerification(input.token, async () => {
        const response = await client.post(
          `/auth/${audience}/generate-tokens`,
          input
        )
        return parseBackendSession(response.data)
      })
    },
    async login(credentials: LoginCredentials) {
      const response = await client.post(`/auth/${audience}/login`, credentials)
      return parseBackendSession(response.data)
    },
    async refresh(refreshToken: string) {
      return coordinateRefresh(refreshToken, async () => {
        const response = await client.post(`/auth/${audience}/refresh-tokens`, {
          refreshToken,
        })
        return parseBackendSession(response.data)
      })
    },
  }
}
