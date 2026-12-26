import { SessionRecovery } from "@vaad/auth/client"
import { createPageMetadata } from "@vaad/seo"
import { Loading } from "@vaad/ui/components/loading"
import type { Metadata } from "next"
import { Suspense } from "react"

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Renew Session",
    description: "Restore access to your VAAD+ account.",
    noIndex: true,
  }),
  referrer: "no-referrer",
}

export default function Page() {
  return (
    <Suspense fallback={<Loading variant="shimmer" />}>
      <SessionRecovery
        audience="users"
        redirectTo="/"
        loginHref="/auth/login"
      />
    </Suspense>
  )
}
