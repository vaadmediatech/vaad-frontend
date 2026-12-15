import { decodeJwt } from "jose"

/** Reads JWT expiry in milliseconds for scheduling; does not verify the signature. */
export function tokenExpiry(token: string): number {
  const { exp } = decodeJwt(token)
  if (typeof exp !== "number" || !Number.isFinite(exp)) {
    throw new Error("Backend token is missing a valid expiry")
  }
  return exp * 1000
}
