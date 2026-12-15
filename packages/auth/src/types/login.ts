import { Route } from "next"
import type { ReactNode } from "react"

export type LoginFormProps = {
  redirectTo: Route
  forgotPasswordHref?: Route
  signUpHref?: Route
  onGoogleSignIn?: () => void | Promise<void>
}

export type AuthLayoutProps = {
  children: ReactNode
}
