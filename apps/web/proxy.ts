import { createAuthProxy } from "@vaad/auth/server"
import type { NextProxy } from "next/server"

import { auth } from "./auth"

const protectedPaths = ["/dashboard", "/checkout"] as const

const authenticatedProxy = auth(
  createAuthProxy({
    audience: "users",
    loginPath: "/auth/login",
    renewPath: "/auth/renew",
    authenticatedRedirect: {
      path: "/dashboard",
      matches: (pathname) =>
        pathname === "/auth" || pathname.startsWith("/auth/"),
    },
    isProtected: (pathname) =>
      protectedPaths.some(
        (path) => pathname === path || pathname.startsWith(`${path}/`)
      ),
  })
)

export const proxy: NextProxy = async (request, event) => {
  const handler = await authenticatedProxy
  return handler(request, event)
}
export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|webp|ico)$).*)",
  ],
}
