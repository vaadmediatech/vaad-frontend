import { isMongoId } from "@vaad/lib"
import type { PaginatedResponse } from "@vaad/types"

import { apiClient } from "@/lib/api"

import type {
  PartnerBoard,
  PartnerDetails,
  PartnerDocumentKind,
  PartnerDocumentReview,
  PartnerExportParams,
  PartnerOption,
  PartnerParams,
  PartnerReasons,
  PartnerRegistration,
  PartnerRow,
  PartnerStats,
} from "../../types"
import { partnerEndpoints } from "../endpoints"

export async function getPartnerOptions() {
  return (await apiClient.get<PartnerOption[]>(partnerEndpoints.options)).data
}

export async function getPartnerDetails(id: string) {
  return (await apiClient.get<PartnerDetails>(partnerEndpoints.detail(id))).data
}

export async function getMediaPartnerByCode(code: string) {
  if (isMongoId(code)) return getPartnerDetails(code)
  const { data } = await apiClient.get<
    PaginatedResponse<{ partnerId: string; partnerCode?: string | null }>
  >(partnerEndpoints.list, { params: { search: code, limit: 100, page: 1 } })
  const match = data.foundItems.find(
    (item) => item.partnerCode === code || item.partnerId === code
  )
  if (!match) throw new Error("Media partner not found")
  return getPartnerDetails(match.partnerId)
}

export async function getMediaPartners(params: PartnerParams) {
  return (
    await apiClient.get<PaginatedResponse<PartnerRow>>(partnerEndpoints.list, {
      params,
    })
  ).data
}

export async function getPartnerStats() {
  return (await apiClient.get<PartnerStats>(partnerEndpoints.stats)).data
}

export async function exportMediaPartners(params: PartnerExportParams) {
  return (
    await apiClient.get<Blob>(partnerEndpoints.export, {
      params,
      responseType: "blob",
    })
  ).data
}

export async function getPartnerRegistration(id: string) {
  if (!isMongoId(id)) {
    const { data } = await apiClient.get<
      PaginatedResponse<{ partnerId: string; partnerCode: string | null }>
    >(partnerEndpoints.list, { params: { search: id, page: 1, limit: 100 } })
    const match = data.foundItems.find((item) => item.partnerCode === id)
    if (!match) throw new Error("Media partner not found")
    id = match.partnerId
  }
  return (
    await apiClient.get<PartnerRegistration>(partnerEndpoints.registration(id))
  ).data
}
export async function getPartnerBoards(
  id: string,
  page: number,
  limit: number
) {
  return (
    await apiClient.get<PaginatedResponse<PartnerBoard>>(
      partnerEndpoints.boards(id),
      { params: { page, limit } }
    )
  ).data
}
export async function getPartnerReasons() {
  return (await apiClient.get<PartnerReasons>(partnerEndpoints.reasons)).data
}
export async function reviewPartnerDocument(
  id: string,
  kind: PartnerDocumentKind,
  input: PartnerDocumentReview
) {
  return (
    await apiClient.patch<PartnerRegistration>(
      partnerEndpoints.review(id, kind),
      input
    )
  ).data
}
export async function verifyPartner(
  id: string,
  input: { status: "APPROVED" | "REJECTED"; note?: string }
) {
  return (
    await apiClient.patch<PartnerRegistration>(
      partnerEndpoints.verification(id),
      input
    )
  ).data
}
export async function suspendPartner(
  id: string,
  input: { reason: string; note?: string }
) {
  await apiClient.patch(partnerEndpoints.suspend(id), input)
}
export async function reactivatePartner(id: string) {
  await apiClient.patch(partnerEndpoints.reactivate(id))
}
export async function deletePartner(
  id: string,
  input: { reason: string; note?: string }
) {
  await apiClient.delete(partnerEndpoints.detail(id), { data: input })
}
