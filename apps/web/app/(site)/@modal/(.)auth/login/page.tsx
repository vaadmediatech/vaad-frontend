import { Suspense } from "react"

import { LoginModal } from "@/components/auth/login-modal"

export default function LoginModalPage() {
  return (
    <Suspense fallback={null}>
      <LoginModal />
    </Suspense>
  )
}
