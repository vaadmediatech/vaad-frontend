import type { NextAuthConfig } from "next-auth"

/** Names session-related cookies per app to avoid collisions on a shared host. */
export function createAuthCookies(
  appId: string,
  secure: boolean
): NextAuthConfig["cookies"] {
  const prefix = `${secure ? "__Secure-" : ""}vaad.${appId}`
  const options = {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    secure,
  }
  return {
    sessionToken: { name: `${prefix}.session-token`, options },
    csrfToken: { name: `${prefix}.csrf-token`, options },
    callbackUrl: { name: `${prefix}.callback-url`, options },
  }
}
