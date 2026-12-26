import { SessionRecovery } from "@vaad/auth/client"
import { createPageMetadata } from "@vaad/seo"
import { Loading } from "@vaad/ui/components/loading"
import { Suspense } from "react"

export const metadata = createPageMetadata({
  title: "Renew Admin Session",
  description: "Restore your VAAD Admin session.",
  noIndex: true,
})

export default function RenewSessionPage() {
  return (
    <Suspense fallback={<Loading variant="shimmer" />}>
      <SessionRecovery
        audience="admins"
        loginHref="/auth/login"
        redirectTo="/"
      />
    </Suspense>
  )
}
