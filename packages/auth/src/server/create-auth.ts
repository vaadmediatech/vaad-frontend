import "server-only"

import NextAuth, { type NextAuthResult } from "next-auth"

import type { CreateAuthOptions } from "../types"
import { createAuthApi } from "./auth-api"
import { createAuthCallbacks } from "./callbacks/create-callbacks"
import { createAuthCookies } from "./cookies"
import { createCredentialsProvider } from "./providers/credentials"
import { createVerificationProvider } from "./providers/email-verification"

/**
 * Configures Auth.js for one app, including its credentials provider and session cookies.
 * Returns handlers and server helpers for the app to mount when integrating auth.
 */
export function createAuth(options: CreateAuthOptions): NextAuthResult {
  const authApi = createAuthApi(options.apiURL, options.audience)

  return NextAuth((request) => ({
    useSecureCookies: options.secureCookies,
    session: { strategy: "jwt" },
    pages: { signIn: options.app.loginPath },
    cookies: createAuthCookies(options.app.appId, options.secureCookies),
    providers: [
      createCredentialsProvider(authApi, options.audience),
      ...(options.audience === "admins"
        ? []
        : [createVerificationProvider(authApi, options.audience)]),
    ],
    callbacks: createAuthCallbacks(
      authApi,
      options.audience,
      Boolean(request && new URL(request.url).pathname === "/api/auth/session")
    ),
  }))
}
