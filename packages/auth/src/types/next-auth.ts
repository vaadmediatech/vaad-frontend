import type { DefaultSession } from "next-auth"
import type {} from "next-auth/jwt"

import type { AuthAudience, AuthSessionError } from "./index"

declare module "next-auth" {
  interface Session {
    user: { id: string } & DefaultSession["user"]
    audience: AuthAudience
    accessToken?: string
    accessTokenExpires?: number
    error?: AuthSessionError
  }
  interface User {
    audience: AuthAudience
    accessToken: string
    refreshToken: string
    accessTokenExpires: number
    refreshTokenExpires: number
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    audience?: AuthAudience
    accessToken?: string
    refreshToken?: string
    accessTokenExpires?: number
    refreshTokenExpires?: number
    error?: AuthSessionError
  }
}
