import { createApiClient } from "@vaad/api-client"

import type {
  ForgotPasswordInput,
  PasswordRecoveryConfig,
  ResetPasswordInput,
} from "../types/password-recovery"

/** Calls the recovery endpoints for one audience, including the URL token in reset requests. */
export function createPasswordRecoveryApi(config: PasswordRecoveryConfig) {
  const client = createApiClient({ baseURL: config.apiURL })
  const prefix = `/auth/${config.audience}`
  return {
    async forgotPassword(input: ForgotPasswordInput) {
      const response = await client.post(`${prefix}/forget-password`, input)
      return response.data
    },
    async resetPassword({ password, token }: ResetPasswordInput) {
      const response = await client.post(`${prefix}/reset-password`, {
        password,
        token,
      })
      return response.data
    },
  }
}
