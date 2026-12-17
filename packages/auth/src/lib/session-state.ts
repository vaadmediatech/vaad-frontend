import type { Session } from "next-auth"

import type { AuthAudience } from "../types"

export type SessionState =
  "authenticated" | "renewable" | "expired" | "unavailable"

/** Distinguishes terminal expiry from renewal and temporary service failures. */
export function getSessionState(
  session: Session | null,
  audience: AuthAudience,
  now = Date.now()
): SessionState {
  if (
    !session?.user?.id ||
    session.audience !== audience ||
    session.error === "SessionExpired"
  )
    return "expired"
  if (session.error === "RefreshUnavailable") return "unavailable"
  if (
    session.error === "RefreshRequired" ||
    !session.accessToken ||
    (session.accessTokenExpires ?? 0) <= now + 30_000
  )
    return "renewable"
  return "authenticated"
}
