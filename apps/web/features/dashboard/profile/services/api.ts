import { apiClient } from "@/lib/api"

import { customerProfileResponseSchema } from "../schemas/profile"
import type {
  ChangeCustomerPasswordInput,
  CustomerProfile,
  UpdateCustomerProfileInput,
} from "../types"
import { profileEndpoints } from "./endpoints"

export async function getCustomerProfile() {
  const { data } = await apiClient.get<CustomerProfile>(
    profileEndpoints.profile
  )
  return data
}

export async function updateCustomerProfile(input: UpdateCustomerProfileInput) {
  const { data } = await apiClient.patch<unknown>(
    profileEndpoints.profile,
    input
  )
  return customerProfileResponseSchema.parse(data)
}

export async function changeCustomerPassword(
  input: ChangeCustomerPasswordInput
) {
  await apiClient.patch(profileEndpoints.password, input)
}
