import { ForgotPasswordForm } from "@vaad/auth/client"

import { env } from "@/env"

export default function ForgotPasswordPage() {
  return (
    <ForgotPasswordForm
      config={{ apiURL: env.NEXT_PUBLIC_API_URL, audience: "admins" }}
      loginHref="/auth/login"
    />
  )
}
