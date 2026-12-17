import { ResetPasswordForm } from "@vaad/auth/client"
import { Loading } from "@vaad/ui/components/loading"
import type { Metadata } from "next"
import { Suspense } from "react"

import { env } from "@/env"

export const metadata: Metadata = { referrer: "no-referrer" }

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<Loading variant="shimmer" />}>
      <ResetPasswordForm
        config={{ apiURL: env.NEXT_PUBLIC_API_URL, audience: "admins" }}
        loginHref="/auth/login"
        requestLinkHref="/auth/forgot-password"
      />
    </Suspense>
  )
}
