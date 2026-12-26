import { ResetPasswordForm } from "@vaad/auth/client"
import { createPageMetadata } from "@vaad/seo"
import { Loading } from "@vaad/ui/components/loading"
import type { Metadata } from "next"
import { Suspense } from "react"

import { adminAuthConfig } from "@/lib/auth-config"

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Set Admin Password",
    description: "Set or update your VAAD Admin account password.",
    noIndex: true,
  }),
  referrer: "no-referrer",
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<Loading variant="shimmer" />}>
      <ResetPasswordForm
        config={adminAuthConfig}
        loginHref="/auth/login"
        requestLinkHref="/auth/forgot-password"
      />
    </Suspense>
  )
}
