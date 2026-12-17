import type { Session } from "next-auth"

import { getSessionState } from "../lib/session-state"
import type { AuthAudience } from "../types"

/** Checks the session at the protected operation; renew only through a cookie-writing adapter. */
export async function requireAuthSession(
  readSession: () => Promise<Session | null>,
  audience: AuthAudience,
  renewSession?: () => Promise<Session | null>
): Promise<Session> {
  let session = await readSession()
  if (getSessionState(session, audience) === "renewable" && renewSession)
    session = await renewSession()
  const state = getSessionState(session, audience)
  if (!session || state !== "authenticated") {
    throw new Error(
      state === "unavailable" || state === "renewable"
        ? "Your session could not be renewed. Please try again."
        : "Please sign in to continue."
    )
  }
  return session
}
