import type { Route } from "next"
import type { z } from "zod"

import type { forgotPasswordSchema } from "../schemas/forgot-password"
import type { PasswordConfirmation } from "../schemas/password"
import type { AuthAudience } from "./index"

export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>
export type ResetPasswordInput = Pick<PasswordConfirmation, "password"> & {
  token: string
}

export type PasswordRecoveryConfig = {
  apiURL: string
  audience: AuthAudience
}

export type ForgotPasswordFormProps = {
  config: PasswordRecoveryConfig
  loginHref: Route
}

export type ResetPasswordFormProps = ForgotPasswordFormProps & {
  requestLinkHref: Route
  tokenQueryKey?: string
}
