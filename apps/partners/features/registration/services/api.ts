import { apiClient } from "@/lib/api"

import type {
  PartnerBusinessPatch,
  PartnerContactsPatch,
  PartnerLocationsPatch,
  PartnerRegistrationResponse,
  PartnerUploadKind,
} from "../types"
import { registrationEndpoints } from "./endpoint"

export async function getRegistration() {
  return (
    await apiClient.get<PartnerRegistrationResponse>(
      registrationEndpoints.current
    )
  ).data
}

export async function saveBusiness(payload: PartnerBusinessPatch) {
  return (
    await apiClient.patch<PartnerRegistrationResponse>(
      registrationEndpoints.business,
      payload
    )
  ).data
}

export async function saveContacts(payload: PartnerContactsPatch) {
  return (
    await apiClient.patch<PartnerRegistrationResponse>(
      registrationEndpoints.contacts,
      payload
    )
  ).data
}

export async function saveLocations(payload: PartnerLocationsPatch) {
  return (
    await apiClient.patch<PartnerRegistrationResponse>(
      registrationEndpoints.locations,
      payload
    )
  ).data
}

export async function submitRegistration() {
  return (
    await apiClient.post<PartnerRegistrationResponse>(
      registrationEndpoints.submit,
      { acceptTerms: true }
    )
  ).data
}

export async function uploadRegistrationFile(
  kind: PartnerUploadKind,
  file: File,
  signal: AbortSignal,
  onProgress: (percent: number) => void
) {
  const body = new FormData()
  body.append("file", file)
  body.append("kind", kind)
  const { data } = await apiClient.post<{
    fileUrl: string
    name: string
    size: number
    contentType: string
    uploadedAt: string
  }>(registrationEndpoints.files, body, {
    signal,
    onUploadProgress: (event) => {
      if (event.total)
        onProgress(Math.round((event.loaded * 100) / event.total))
    },
  })
  if (!data.fileUrl)
    throw new Error("The upload response did not contain a file URL.")
  return { url: data.fileUrl }
}
