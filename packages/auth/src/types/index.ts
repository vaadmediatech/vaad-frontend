import type { NextAuthConfig, Session } from "next-auth"

import type { AuthAppConfig } from "../config"
import type { BackendSessionResponse } from "../schemas/backend-session"
import type { createAuthApi } from "../server/auth-api"

export type { LoginCredentials } from "../schemas/login"
export type { NextAuthResult } from "next-auth"
import type {} from "./next-auth"

export type AuthAudience = "users" | "admins" | "media-partners"
export type AuthSessionError =
  "SessionExpired" | "RefreshUnavailable" | "RefreshRequired"

export type AuthProfile = {
  id: BackendSessionResponse["data"]["profile"]["_id"]
  email: BackendSessionResponse["data"]["profile"]["email"]
  name: BackendSessionResponse["data"]["profile"]["fullName"]
}

export type BackendSession = BackendSessionResponse["data"]["tokens"] & {
  profile: AuthProfile
  accessTokenExpires: number
  refreshTokenExpires: number
}

export type AuthApi = ReturnType<typeof createAuthApi>

export type CreateAuthOptions = {
  app: AuthAppConfig
  audience: AuthAudience
  apiURL: string
  secureCookies: boolean
}

export type AuthCallbacks = NonNullable<NextAuthConfig["callbacks"]>

export type SessionAccess = {
  onSessionExpired?: () => void
  getSession: () => Promise<Session | null>
  refreshSession: () => Promise<Session | null>
}

export type RefreshOptions = {
  canRefresh: boolean
  force?: boolean
  now?: number
}
