import { createApiClient } from "@vaad/api-client"

import { forgotPasswordSchema } from "../schemas/forgot-password"
import type { SignUpConfig } from "./sign-up"

export function createResendVerificationApi({
  apiURL,
  audience,
}: SignUpConfig) {
  const client = createApiClient({ baseURL: apiURL })
  return async (input: { email: string }) => {
    await client.post(
      `/auth/${audience}/resend-verification`,
      forgotPasswordSchema.parse(input)
    )
  }
}
