import { apiClient } from "@/lib/api"

import type {
  AdminProfile,
  ChangeAdminPasswordInput,
  UpdateAdminProfileInput,
} from "../types"
import { profileEndpoints } from "./endpoints"

export async function getAdminProfile() {
  return (await apiClient.get<AdminProfile>(profileEndpoints.profile)).data
}

export async function updateAdminProfile(input: UpdateAdminProfileInput) {
  return (await apiClient.patch<AdminProfile>(profileEndpoints.profile, input))
    .data
}

export async function changeAdminPassword(input: ChangeAdminPasswordInput) {
  await apiClient.patch(profileEndpoints.password, input)
}
