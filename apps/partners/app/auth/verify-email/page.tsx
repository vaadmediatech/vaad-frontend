import { EmailVerification } from "@vaad/auth/client"
import { Loading } from "@vaad/ui/components/loading"
import type { Metadata } from "next"
import { Suspense } from "react"

import { partnersAuthConfig } from "@/lib/auth-config"

export const metadata: Metadata = { referrer: "no-referrer" }

export default function Page() {
  return (
    <Suspense fallback={<Loading variant="shimmer" />}>
      <EmailVerification
        config={partnersAuthConfig}
        redirectTo="/"
        loginHref="/auth/login"
      />
    </Suspense>
  )
}
