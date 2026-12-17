import { EmailVerification } from "@vaad/auth/client"
import { Loading } from "@vaad/ui/components/loading"
import type { Metadata } from "next"
import { Suspense } from "react"

import { env } from "@/env"

export const metadata: Metadata = { referrer: "no-referrer" }

export default function Page() {
  return (
    <Suspense fallback={<Loading variant="shimmer" />}>
      <EmailVerification
        config={{ apiURL: env.NEXT_PUBLIC_API_URL, audience: "media-partners" }}
        redirectTo="/"
        loginHref="/auth/login"
      />
    </Suspense>
  )
}
