import { LoginForm } from "@vaad/auth/client"
import { Loading } from "@vaad/ui/components/loading"
import { Suspense } from "react"

export default function LoginPage() {
  return (
    <Suspense fallback={<Loading variant="shimmer" />}>
      <LoginForm redirectTo="/" forgotPasswordHref="/auth/forgot-password" />
    </Suspense>
  )
}
