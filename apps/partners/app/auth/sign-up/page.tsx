import { SignUpForm } from "@vaad/auth/client"
import { Loading } from "@vaad/ui/components/loading"
import type { Metadata } from "next"
import { Suspense } from "react"

import { env } from "@/env"

export const metadata: Metadata = { referrer: "no-referrer" }

export default function Page() {
  return (
    <Suspense fallback={<Loading variant="shimmer" />}>
      <SignUpForm
        config={{ apiURL: env.NEXT_PUBLIC_API_URL, audience: "media-partners" }}
        loginHref="/auth/login"
        terms={<>I agree to the Terms and Conditions and Privacy Policy.</>}
      />
    </Suspense>
  )
}
