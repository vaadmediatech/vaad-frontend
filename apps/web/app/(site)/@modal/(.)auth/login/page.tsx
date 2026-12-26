import { createPageMetadata } from "@vaad/seo"
import { Suspense } from "react"

import { LoginModal } from "@/components/auth/login-modal"

export const metadata = createPageMetadata({
  title: "Sign In",
  description: "Sign in to manage your VAAD+ account and bookings.",
  noIndex: true,
})

export default function LoginModalPage() {
  return (
    <Suspense fallback={null}>
      <LoginModal />
    </Suspense>
  )
}
