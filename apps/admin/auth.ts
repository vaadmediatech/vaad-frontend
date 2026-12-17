import { createAuth } from "@vaad/auth/server"
import type { NextAuthResult } from "@vaad/auth/types"

import { env } from "./env"

const adminAuth = createAuth({
  app: {
    appId: "admin",
    loginPath: "/auth/login",
    afterSignInPath: "/",
    allowSignUp: false,
  },
  audience: "admins",
  apiURL: env.NEXT_PUBLIC_API_URL,
  secureCookies: env.NODE_ENV === "production",
})

export const auth: NextAuthResult["auth"] = adminAuth.auth
export const handlers: NextAuthResult["handlers"] = adminAuth.handlers

export const renewSession = () => adminAuth.unstable_update({})
