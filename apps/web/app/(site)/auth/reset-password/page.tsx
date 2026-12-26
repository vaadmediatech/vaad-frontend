import { ResetPasswordForm } from "@vaad/auth/client"
import { createPageMetadata } from "@vaad/seo"
import { Loading } from "@vaad/ui/components/loading"
import type { Metadata } from "next"
import { Suspense } from "react"

import { webAuthConfig } from "@/lib/auth-config"

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Reset Password",
    description: "Set a new password for your VAAD+ account.",
    noIndex: true,
  }),
  referrer: "no-referrer",
}

export default function Page() {
  return (
    <Suspense fallback={<Loading variant="shimmer" />}>
      <ResetPasswordForm
        config={webAuthConfig}
        loginHref="/auth/login"
        requestLinkHref="/auth/forgot-password"
      />
    </Suspense>
  )
}
