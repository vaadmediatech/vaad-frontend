"use client"

export {
  EmailVerification,
  type EmailVerificationProps,
} from "../components/email-verification"
export { ForgotPasswordForm } from "../components/forgot-password-form"
export { LoginForm } from "../components/login-form"
export {
  LogoutButton,
  type LogoutButtonProps,
} from "../components/logout-button"
export {
  LogoutProgress,
  type LogoutProgressProps,
} from "../components/logout-progress"
export {
  NewPasswordForm,
  type NewPasswordFormProps,
} from "../components/new-password-form"
export { ResetPasswordForm } from "../components/reset-password-form"
export { SessionGate, type SessionGateProps } from "../components/session-gate"
export {
  SessionRecovery,
  type SessionRecoveryProps,
} from "../components/session-recovery"
export { SignUpForm, type SignUpFormProps } from "../components/sign-up-form"
export { authKeys } from "../constants/query-keys"
export { useLogin } from "../hooks/use-login"
export { useLogout } from "../hooks/use-logout"
export { useSignUp } from "../hooks/use-sign-up"
export { createAuthenticatedApiClient } from "./create-authenticated-api-client"
export {
  getSession,
  SessionProvider,
  signIn,
  signOut,
  useSession,
} from "next-auth/react"
