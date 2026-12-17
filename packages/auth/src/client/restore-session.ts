import type { Session } from "next-auth"

/** Reads the cookie-writing endpoint and synchronizes the persistent SessionProvider. */
export async function restoreSession(
  update: () => Promise<Session | null | undefined>
): Promise<Session | null> {
  // Auth.js update() swallows fetch failures as null. Check the HTTP boundary first
  // so an outage cannot be mistaken for an absent session and force login.
  const response = await fetch("/api/auth/session", { cache: "no-store" })
  if (!response.ok)
    throw new Error("Your session could not be renewed. Please try again.")
  const session: Session | null = await response.json()
  if (!session) return null
  const synchronized = await update()
  if (!synchronized)
    throw new Error("Your session could not be synchronized. Please try again.")
  return synchronized
}
