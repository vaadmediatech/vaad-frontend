import { ApiError } from "@vaad/api-client"
import type { JWT } from "next-auth/jwt"

import type { BackendSession, RefreshOptions } from "../types"

export const EXPIRY_BUFFER = 30_000

function expired(token: JWT): JWT {
  const result = { ...token, error: "SessionExpired" as const }
  delete result.accessToken
  delete result.refreshToken
  return result
}

/**
 * Retains valid tokens or renews them when the caller can persist the updated cookie.
 * Clears rejected credentials; temporary failures leave the session renewable.
 */
export async function resolveToken(
  token: JWT,
  refresh: (refreshToken: string) => Promise<BackendSession>,
  options: RefreshOptions
): Promise<JWT> {
  const now = options.now ?? Date.now()
  if (
    token.error === "SessionExpired" ||
    !token.refreshToken ||
    !token.refreshTokenExpires ||
    token.refreshTokenExpires <= now
  ) {
    return expired(token)
  }
  if (
    !options.force &&
    token.accessToken &&
    token.accessTokenExpires &&
    token.accessTokenExpires > now + EXPIRY_BUFFER
  ) {
    return { ...token, error: undefined }
  }
  // Server Components cannot persist a replacement cookie. Refresh through Auth.js
  // session GET/POST (or update in a Server Action), where Set-Cookie reaches the browser.
  if (!options.canRefresh)
    return { ...token, accessToken: undefined, error: "RefreshUnavailable" }
  try {
    const next = await refresh(token.refreshToken)
    if (
      next.profile.id !== token.sub ||
      next.refreshTokenExpires <= now ||
      next.accessTokenExpires <= now + EXPIRY_BUFFER
    ) {
      return expired(token)
    }
    return {
      ...token,
      name: next.profile.name,
      email: next.profile.email,
      accessToken: next.accessToken,
      refreshToken: next.refreshToken,
      accessTokenExpires: next.accessTokenExpires,
      refreshTokenExpires: next.refreshTokenExpires,
      error: undefined,
    }
  } catch (error) {
    if (
      error instanceof ApiError &&
      (error.status === 401 || error.status === 403)
    )
      return expired(token)
    // A network outage must not permanently destroy an otherwise renewable session.
    return { ...token, accessToken: undefined, error: "RefreshUnavailable" }
  }
}
