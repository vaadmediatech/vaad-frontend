import { SessionRecovery } from "@vaad/auth/client"
import { Loading } from "@vaad/ui/components/loading"
import { Suspense } from "react"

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
