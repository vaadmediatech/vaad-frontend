import { createAuth } from "@vaad/auth/server"
import type { NextAuthResult } from "@vaad/auth/types"

import { env } from "./env"

const appAuth = createAuth({
  app: {
    appId: "web",
    loginPath: "/auth/login",
    afterSignInPath: "/",
    allowSignUp: true,
  },
  audience: "users",
  apiURL: env.NEXT_PUBLIC_API_URL,
  secureCookies: env.NODE_ENV === "production",
})

export const auth: NextAuthResult["auth"] = appAuth.auth
export const handlers: NextAuthResult["handlers"] = appAuth.handlers
export const renewSession = () => appAuth.unstable_update({})
