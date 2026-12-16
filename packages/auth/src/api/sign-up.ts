import { createApiClient } from "@vaad/api-client"

import type { SignUpInput } from "../schemas/sign-up"

export type SignUpConfig = {
  apiURL: string
  audience: "users" | "media-partners"
}

/** Registers either public audience with the agreed signup fields; business details belong to onboarding. */
export function createSignUpApi({ apiURL, audience }: SignUpConfig) {
  const client = createApiClient({ baseURL: apiURL })
  return {
    async signUp(input: SignUpInput) {
      const response = await client.post(`/auth/${audience}/sign-up`, input)
      return response.data
    },
  }
}
