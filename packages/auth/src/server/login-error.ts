import { ApiError } from "@vaad/api-client"
import { CredentialsSignin } from "next-auth"

import type { SignInErrorCode } from "../lib/sign-in-error"

/** Only safe public categories cross the Auth.js redirect boundary. */
export class AuthCredentialsError extends CredentialsSignin {
  constructor(public override code: SignInErrorCode) {
    super()
  }
}

export function loginErrorCode(error: unknown): SignInErrorCode {
  if (!(error instanceof ApiError) || !error.status || error.status >= 500)
    return "service_unavailable"
  if (error.status === 401) return "invalid_credentials"
  if (error.status === 403) {
    if (error.message.startsWith("Verify your email before logging in"))
      return "verification_required"
    if (/^This account has been (deactivated|suspended)/.test(error.message))
      return "account_unavailable"
  }
  return "signin_failed"
}
