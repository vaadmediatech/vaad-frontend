import { SignUpForm } from "@vaad/auth/client"
import { createPageMetadata } from "@vaad/seo"
import { Loading } from "@vaad/ui/components/loading"
import type { Metadata } from "next"
import { Suspense } from "react"

import { webAuthConfig } from "@/lib/auth-config"

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Create an Account",
    description: "Create a VAAD+ account to save and manage your bookings.",
    noIndex: true,
  }),
  referrer: "no-referrer",
}

export default function Page() {
  return (
    <Suspense fallback={<Loading variant="shimmer" />}>
      <SignUpForm
        config={webAuthConfig}
        loginHref="/auth/login"
        terms={<>I agree to the Terms and Conditions and Privacy Policy.</>}
      />
    </Suspense>
  )
}
