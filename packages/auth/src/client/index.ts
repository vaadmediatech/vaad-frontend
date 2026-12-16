"use client"

export {
  EmailVerification,
  type EmailVerificationProps,
} from "../components/email-verification"
export { ForgotPasswordForm } from "../components/forgot-password-form"
export { LoginForm } from "../components/login-form"
export {
  NewPasswordForm,
  type NewPasswordFormProps,
} from "../components/new-password-form"
export { ResetPasswordForm } from "../components/reset-password-form"
export { SignUpForm, type SignUpFormProps } from "../components/sign-up-form"
export { authKeys } from "../constants/query-keys"
export { useLogin } from "../hooks/use-login"
export { useSignUp } from "../hooks/use-sign-up"
export { createAuthenticatedApiClient } from "./create-authenticated-api-client"
export {
  getSession,
  SessionProvider,
  signIn,
  signOut,
  useSession,
} from "next-auth/react"
