import { createAuthProxy } from "@vaad/auth/server"
import type { NextProxy } from "next/server"

import { auth } from "./auth"

const authenticatedProxy = auth(
  createAuthProxy({
    audience: "users",
    loginPath: "/auth/login",
    renewPath: "/auth/renew",
    isProtected: (pathname) =>
      ["/profile", "/settings", "/account"].some(
        (path) => pathname === path || pathname.startsWith(`${path}/`)
      ),
  })
)

export const proxy: NextProxy = async (request, event) => {
  // The installed Auth.js lazy configuration resolves its wrapper asynchronously.
  const handler = await authenticatedProxy
  return handler(request, event)
}
export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|webp|ico)$).*)",
  ],
}
