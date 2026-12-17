import { SessionRecovery } from "@vaad/auth/client"
import { Loading } from "@vaad/ui/components/loading"
import type { Metadata } from "next"
import { Suspense } from "react"

export const metadata: Metadata = { referrer: "no-referrer" }

export default function Page() {
  return (
    <Suspense fallback={<Loading variant="shimmer" />}>
      <SessionRecovery
        audience="media-partners"
        redirectTo="/"
        loginHref="/auth/login"
      />
    </Suspense>
  )
}
