import { createAuthProxy } from "@vaad/auth/server"
import type { NextProxy } from "next/server"

import { auth } from "./auth"

const authenticatedProxy = auth(
  createAuthProxy({
    audience: "media-partners",
    loginPath: "/auth/login",
    renewPath: "/auth/renew",
    authenticatedRedirect: {
      path: "/",
      matches: (pathname) =>
        pathname === "/auth" || pathname.startsWith("/auth/"),
    },
    isProtected: (pathname) =>
      pathname !== "/auth" && !pathname.startsWith("/auth/"),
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
