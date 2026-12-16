import { ApiError } from "@vaad/api-client"
import Credentials from "next-auth/providers/credentials"

import { authTokenSchema } from "../../lib/auth-link"
import type { AuthApi, AuthAudience } from "../../types"
import { AuthCredentialsError } from "../login-error"

/** Exchanges only the email token; browser-supplied session data is never trusted. */
export function createVerificationProvider(
  authApi: AuthApi,
  audience: AuthAudience
) {
  return Credentials({
    id: "email-verification",
    credentials: { token: { type: "text" } },
    async authorize(input) {
      const parsed = authTokenSchema.safeParse(input.token)
      if (!parsed.success) throw new AuthCredentialsError("invalid_link")
      try {
        const session = await authApi.verifyEmail({ token: parsed.data })
        if (
          session.accessTokenExpires <= Date.now() ||
          session.refreshTokenExpires <= Date.now()
        )
          throw new AuthCredentialsError("invalid_link")
        return {
          ...session.profile,
          ...session,
          audience,
          id: session.profile.id,
        }
      } catch (error) {
        if (error instanceof AuthCredentialsError) throw error
        throw new AuthCredentialsError(
          error instanceof ApiError &&
            [400, 401, 410].includes(error.status ?? 0)
            ? "invalid_link"
            : error instanceof ApiError && error.status === 403
              ? "account_unavailable"
              : "service_unavailable"
        )
      }
    },
  })
}
