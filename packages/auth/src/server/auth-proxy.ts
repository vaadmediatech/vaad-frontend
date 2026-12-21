import { Route } from "next"
import {
  type NextFetchEvent,
  type NextRequest,
  NextResponse,
} from "next/server"
import type { Session } from "next-auth"

import { createLoginHref } from "../lib/auth-destination"
import { getSessionState } from "../lib/session-state"
import type { AuthAudience } from "../types"

export type AuthRoutePolicy = {
  audience: AuthAudience
  loginPath: Route
  renewPath: Route
  isProtected: (pathname: string) => boolean
  authenticatedRedirect?: {
    path: Route
    matches: (pathname: string) => boolean
  }
}

/** Shared redirect policy. Apps wrap this callback with their own Auth.js auth helper. */
export function createAuthProxy(
  policy: AuthRoutePolicy
): (
  request: NextRequest & { auth: Session | null },
  event: NextFetchEvent
) => NextResponse {
  return (request: NextRequest & { auth: Session | null }) => {
    const { pathname, search } = request.nextUrl
    if (
      policy.authenticatedRedirect?.matches(pathname) &&
      getSessionState(request.auth, policy.audience) === "authenticated"
    ) {
      return NextResponse.redirect(
        new URL(policy.authenticatedRedirect.path, request.url)
      )
    }
    if (
      pathname.startsWith("/api/auth/") ||
      pathname.startsWith("/_next/") ||
      pathname === "/favicon.ico" ||
      !policy.isProtected(pathname)
    )
      return NextResponse.next()
    const state = getSessionState(request.auth, policy.audience)
    if (state === "authenticated") return NextResponse.next()
    const path = state === "expired" ? policy.loginPath : policy.renewPath
    return NextResponse.redirect(
      new URL(createLoginHref(path, pathname + search), request.url)
    )
  }
}
