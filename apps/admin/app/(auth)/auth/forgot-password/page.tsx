import { ForgotPasswordForm } from "@vaad/auth/client"
import { createPageMetadata } from "@vaad/seo"

import { adminAuthConfig } from "@/lib/auth-config"

export const metadata = createPageMetadata({
  title: "Reset Admin Password",
  description: "Request a password reset link for your VAAD Admin account.",
  noIndex: true,
})

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm config={adminAuthConfig} loginHref="/auth/login" />
}
