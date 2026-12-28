import type { z } from "zod"

import type { ProfileFormValues } from "./schemas/profile"
import type { customerProfileResponseSchema } from "./schemas/profile"

export type CustomerProfile = z.infer<typeof customerProfileResponseSchema>

export type UpdateCustomerProfileInput = Partial<
  Omit<ProfileFormValues, "avatarUrl" | "phoneNumber">
> & {
  phoneNumber?: string | null
  avatarUrl?: string | null
}

export type ChangeCustomerPasswordInput = {
  oldPassword: string
  newPassword: string
  confirmPassword: string
}
