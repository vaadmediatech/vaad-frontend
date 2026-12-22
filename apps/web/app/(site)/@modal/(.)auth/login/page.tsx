import { Suspense } from "react"

import { LoginModal } from "@/components/auth/login-modal"
import { env } from "@/env"

export default function LoginModalPage() {
  return (
    <Suspense fallback={null}>
      <LoginModal apiURL={env.NEXT_PUBLIC_API_URL} />
    </Suspense>
  )
}
