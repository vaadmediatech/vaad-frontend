import { LoginForm } from "@vaad/auth/client"
import { createPageMetadata } from "@vaad/seo"
import { Loading } from "@vaad/ui/components/loading"
import { Suspense } from "react"

export const metadata = createPageMetadata({
  title: "Admin Sign In",
  description: "Sign in to manage VAAD campaigns and platform operations.",
  noIndex: true,
})

export default function LoginPage() {
  return (
    <Suspense fallback={<Loading variant="shimmer" />}>
      <LoginForm redirectTo="/" forgotPasswordHref="/auth/forgot-password" />
    </Suspense>
  )
}
