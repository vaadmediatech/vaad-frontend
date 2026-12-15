import { LoginForm } from "@vaad/auth/client"

export default function LoginPage() {
  return <LoginForm redirectTo="/" forgotPasswordHref="/forgot-password" />
}
