import Credentials from "next-auth/providers/credentials"

import { loginSchema } from "../../schemas/login"
import type { AuthApi, AuthAudience } from "../../types"
import { AuthCredentialsError, loginErrorCode } from "../login-error"

/** Connects Auth.js credentials sign-in to the validated backend login request. */
export function createCredentialsProvider(
  authApi: AuthApi,
  audience: AuthAudience
) {
  return Credentials({
    credentials: {
      email: { type: "email" },
      password: { type: "password" },
    },
    async authorize(input) {
      const parsed = loginSchema.safeParse(input)
      if (!parsed.success) throw new AuthCredentialsError("invalid_credentials")

      try {
        const session = await authApi.login(parsed.data)
        if (
          session.accessTokenExpires <= Date.now() ||
          session.refreshTokenExpires <= Date.now()
        )
          return null

        return {
          ...session.profile,
          audience,
          accessToken: session.accessToken,
          refreshToken: session.refreshToken,
          accessTokenExpires: session.accessTokenExpires,
          refreshTokenExpires: session.refreshTokenExpires,
        }
      } catch (error) {
        throw new AuthCredentialsError(loginErrorCode(error))
      }
    },
  })
}
