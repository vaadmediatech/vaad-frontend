import { Route } from "next"
import type { StaticImageData } from "next/image"
import type { ReactNode } from "react"

import { SignUpConfig } from "../api/sign-up"

export type LoginFormProps = {
  redirectTo: Route
  compact?: boolean
  forgotPasswordHref?: Route
  signUpHref?: Route
  verificationConfig?: SignUpConfig
  onGoogleSignIn?: () => void | Promise<void>
}

export type AuthLayoutProps = {
  children: ReactNode
  image?: StaticImageData | string
  variant?: "page" | "dialog"
}
