import type { Route } from "next"

/** Accepts only canonical, same-app destinations outside the auth flow. */
export function getAuthDestination(
  value: string | null | undefined,
  fallback: string = "/",
  authPathPrefix = "/auth"
): Route {
  if (!value) return fallback as Route
  try {
    let decoded = value
    for (let pass = 0; pass < 5; pass++) {
      if (
        !decoded.startsWith("/") ||
        decoded.startsWith("//") ||
        decoded.includes("\\") ||
        Array.from(decoded).some(
          (character) =>
            character.charCodeAt(0) <= 32 || character.charCodeAt(0) === 127
        )
      )
        return fallback as Route
      const url = new URL(decoded, "https://auth.invalid")
      if (
        url.origin !== "https://auth.invalid" ||
        url.pathname === authPathPrefix ||
        url.pathname.startsWith(`${authPathPrefix}/`) ||
        url.pathname.startsWith("/api/auth")
      )
        return fallback as Route
      const next = decodeURIComponent(decoded)
      if (next === decoded) return value as Route
      decoded = next
    }
  } catch {
    /* Malformed URL or encoding. */
  }
  return fallback as Route
}

export function createLoginHref(loginPath: string, destination: string): Route {
  return `${loginPath}?${new URLSearchParams({ next: getAuthDestination(destination) })}` as Route
}

/** Carries a validated destination between public auth pages. */
export function withAuthDestination(
  path: Route,
  destination: string | null
): Route {
  return destination ? createLoginHref(path, destination) : path
}
