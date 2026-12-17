import { Route } from "next"
import type { ReactNode } from "react"

import { SignUpConfig } from "../api/sign-up"

export type LoginFormProps = {
  redirectTo: Route
  forgotPasswordHref?: Route
  signUpHref?: Route
  verificationConfig?: SignUpConfig
  onGoogleSignIn?: () => void | Promise<void>
}

export type AuthLayoutProps = {
  children: ReactNode
}
