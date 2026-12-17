import type { Route } from "next"

/** Accepts only canonical, same-app destinations outside the auth flow. */
export function getAuthDestination(
  value: string | null | undefined,
  fallback = "/",
  authPathPrefix = "/auth"
): Route {
  if (!value) return fallback as Route
  try {
    if (
      !value.startsWith("/") ||
      value.startsWith("//") ||
      value.includes("\\") ||
      Array.from(value).some(
        (character) =>
          character.charCodeAt(0) <= 32 || character.charCodeAt(0) === 127
      )
    )
      return fallback as Route
    const original = new URL(value, "https://auth.invalid")
    // Decode the path only: query values may legitimately contain spaces or %.
    let path = original.pathname
    for (let pass = 0; pass < 5; pass++) {
      if (
        !path.startsWith("/") ||
        path.startsWith("//") ||
        path.includes("\\") ||
        Array.from(path).some(
          (character) =>
            character.charCodeAt(0) <= 32 || character.charCodeAt(0) === 127
        )
      )
        return fallback as Route
      const canonical = new URL(path, original.origin)
      if (
        canonical.origin !== original.origin ||
        canonical.pathname === authPathPrefix ||
        canonical.pathname.startsWith(`${authPathPrefix}/`) ||
        canonical.pathname.startsWith("/api/auth")
      )
        return fallback as Route
      const decoded = decodeURIComponent(path)
      if (decoded === path)
        return (original.pathname + original.search + original.hash) as Route
      path = decoded
    }
  } catch {
    /* Malformed paths are not redirect destinations. */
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
