import { ForgotPasswordForm } from "@vaad/auth/client"

import { adminAuthConfig } from "@/lib/auth-config"

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm config={adminAuthConfig} loginHref="/auth/login" />
}
