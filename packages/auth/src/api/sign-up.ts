import { createApiClient } from "@vaad/api-client"

import { getSignUpSchema, type SignUpInput } from "../schemas/sign-up"

export type SignUpConfig = {
  apiURL: string
  audience: "users" | "media-partners"
}

/** Registers either public audience with the agreed signup fields; business details belong to onboarding. */
export function createSignUpApi({ apiURL, audience }: SignUpConfig) {
  const client = createApiClient({ baseURL: apiURL })
  return {
    async signUp(input: SignUpInput) {
      const values = getSignUpSchema(audience).parse({
        phoneNumber: "",
        ...input,
        confirmPassword: input.password,
      })
      const common = {
        fullName: values.fullName,
        email: values.email,
        password: values.password,
      }
      const payload =
        audience === "users"
          ? {
              ...common,
              phoneNumber: values.phoneNumber,
              termsAndCondition: values.termsAndCondition,
            }
          : { ...common, termsAndConditions: values.termsAndCondition }
      const response = await client.post(`/auth/${audience}/sign-up`, payload)
      return response.data
    },
  }
}
