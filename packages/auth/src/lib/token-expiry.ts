import { decodeJwt } from "jose"

/** Reads JWT expiry in milliseconds for scheduling; does not verify the signature. */
export function tokenExpiry(token: string): number {
  const { exp } = decodeJwt(token)
  if (typeof exp !== "number" || !Number.isFinite(exp)) {
    throw new Error("Backend token is missing a valid expiry")
  }
  return exp * 1000
}

/** Returns an expiry hint for JWTs; opaque tokens still require backend validation. */
export function isTokenExpired(token: string, now = Date.now()): boolean {
  try {
    return tokenExpiry(token) <= now
  } catch {
    return false
  }
}
