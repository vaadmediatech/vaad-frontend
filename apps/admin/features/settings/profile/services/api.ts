import { adminProfileResponseSchema } from "@/features/settings/profile/schemas/profile"
import { apiClient } from "@/lib/api"

import type {
  AdminProfile,
  ChangeAdminPasswordInput,
  UpdateAdminProfileInput,
} from "../types"
import { profileEndpoints } from "./endpoints"

export async function getAdminProfile() {
  const { data } = await apiClient.get<AdminProfile>(profileEndpoints.profile)
  return data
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
