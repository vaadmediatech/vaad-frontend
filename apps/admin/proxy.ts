import { createAuthProxy } from "@vaad/auth/server"
import type { NextProxy } from "next/server"

import { auth } from "./auth"

const authenticatedProxy = auth(
  createAuthProxy({
    audience: "admins",
    loginPath: "/auth/login",
    renewPath: "/auth/renew",
    isProtected: (pathname) =>
      pathname !== "/auth" && !pathname.startsWith("/auth/"),
  })
)

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|webp|ico)$).*)",
  ],
}

export const proxy: NextProxy = async (request, event) => {
  const handler = await authenticatedProxy
  return handler(request, event)
}
