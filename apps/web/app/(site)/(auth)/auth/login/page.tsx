import { LoginForm } from "@vaad/auth/client"
import { createPageMetadata } from "@vaad/seo"
import { Loading } from "@vaad/ui/components/loading"
import type { Metadata } from "next"
import { Suspense } from "react"

import { webAuthConfig } from "@/lib/auth-config"

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Sign In",
    description: "Sign in to manage your VAAD+ account and bookings.",
    noIndex: true,
  }),
  referrer: "no-referrer",
}

export default function Page() {
  return (
    <Suspense fallback={<Loading variant="shimmer" />}>
      <LoginForm
        redirectTo="/"
        forgotPasswordHref="/auth/forgot-password"
        signUpHref="/auth/sign-up"
        verificationConfig={webAuthConfig}
      />
    </Suspense>
  )
}
