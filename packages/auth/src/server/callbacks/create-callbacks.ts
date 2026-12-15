import type { AuthApi, AuthAudience, AuthCallbacks } from "../../types"
import { resolveToken } from "../refresh"

/**
 * Defines token renewal and the fields exposed through the public session.
 * Refresh tokens stay inside the encrypted cookie, outside the client session.
 */
export function createAuthCallbacks(
  authApi: AuthApi,
  audience: AuthAudience,
  canRefresh: boolean
): AuthCallbacks {
  return {
    async jwt({ token, user, trigger }) {
      if (user) {
        return {
          sub: user.id,
          name: user.name,
          email: user.email,
          audience: user.audience,
          accessToken: user.accessToken,
          refreshToken: user.refreshToken,
          accessTokenExpires: user.accessTokenExpires,
          refreshTokenExpires: user.refreshTokenExpires,
        }
      }
      if (token.audience !== audience) return null

      return resolveToken(token, authApi.refresh, {
        canRefresh: canRefresh || trigger === "update",
        force: trigger === "update",
      })
    },
    session({ session, token }) {
      session.user.id = token.sub ?? ""
      session.user.name = token.name
      session.user.email = token.email ?? ""
      session.audience = audience
      session.accessToken = token.accessToken
      session.accessTokenExpires = token.accessTokenExpires
      session.error = token.error
      return session
    },
  }
}
