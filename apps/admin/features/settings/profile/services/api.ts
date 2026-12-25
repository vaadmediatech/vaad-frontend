import { apiClient } from "@/lib/api"

import { adminProfileResponseSchema } from "../schemas/profile"
import type {
  ChangeAdminPasswordInput,
  UpdateAdminProfileInput,
} from "../types"
import { profileEndpoints } from "./endpoints"

export async function getAdminProfile() {
  const { data } = await apiClient.get<unknown>(profileEndpoints.profile)
  return adminProfileResponseSchema.parse(data)
}

export async function updateAdminProfile(input: UpdateAdminProfileInput) {
  const { data } = await apiClient.patch<unknown>(
    profileEndpoints.profile,
    input
  )
  return adminProfileResponseSchema.parse(data)
}

export async function changeAdminPassword(input: ChangeAdminPasswordInput) {
  await apiClient.patch(profileEndpoints.password, input)
}
