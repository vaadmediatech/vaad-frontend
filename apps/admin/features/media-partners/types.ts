import type { AdminDateRangeFilter } from "@/types/filters"
import type { PartnerStatus } from "@/types/status"
export type PartnerOption = {
  _id: string
  email: string
  fullName: string
  businessName: string
  status: string
  verificationStatus?: string
}

export type PartnerIdStatus = "ASSIGNED" | "UNASSIGNED"

export type PartnerIdPartner = Pick<PartnerOption, "_id" | "email"> &
  Partial<Pick<PartnerOption, "fullName" | "businessName">>

export type PartnerId = {
  _id: string
  code: string
  status: PartnerIdStatus
  partner: PartnerIdPartner | null
  boardCount: number
  createdAt?: string
  updatedAt?: string
}

export type PartnerIdOption = {
  _id: string
  code: string
  mediaPartnerId?: string | null
}

export type PartnerIdParams = {
  page: number
  limit: number
  search?: string
  status?: PartnerIdStatus
}

export type PartnerIdOptionsParams = {
  search?: string
  exclude?: string
}

export type PartnerDetails = PartnerOption & {
  partnerId: string
  address?: string
  city?: string
  state?: string
  country?: string
}

export type PartnerRow = {
  partnerId: string
  partnerCode: string | null
  mediaPartner: string
  businessName: string | null
  fullName: string
  email: string
  primaryContact: string | null
  dateJoined: string
  boardCount: number
  status: PartnerStatus
}

export type PartnerFilters = AdminDateRangeFilter & {
  search?: string
  status?: PartnerStatus
}

export type PartnerParams = PartnerFilters & { page?: number; limit?: number }
export type PartnerExportParams = PartnerFilters & { mediaPartnerId?: string }
export type PartnerStats = Record<
  "totalPartners" | "activePartners" | "pendingRequests" | "suspendedPartners",
  import("@vaad/types").MetricComparison
>

export type PartnerDocumentKind =
  "CAC_CERTIFICATE" | "VAT_CERTIFICATE" | "SSAA_LICENSE"
export type PartnerDocument = {
  fileUrl: string
  url: string
  name: string
  size: number
  contentType: string
  uploadedAt: string
  label: string
  review: {
    status: "PENDING" | "APPROVED" | "REJECTED"
    reason: string | null
    reasonLabel: string | null
    message: string | null
    reviewedAt: string | null
  } | null
}
export type PartnerContact = {
  fullName: string | null
  phoneNumber: string | null
  email: string | null
  designation: string | null
}
export type PartnerRegistration = {
  partnerId: string
  partnerCode: string | null
  nextPartnerCode: string | null
  fullName: string
  email: string
  accountStatus: "ACTIVE" | "SUSPENDED" | "AWAITING_EMAIL_VERIFICATION"
  status: PartnerStatus
  verificationStatus: "NOT_SUBMITTED" | "PENDING" | "APPROVED" | "REJECTED"
  verificationNote: string | null
  boardCount: number
  canApprove: boolean
  canDecline: boolean
  canReviewDocuments: boolean
  canSuspend: boolean
  canReactivate: boolean
  business: {
    businessName: string | null
    businessType: string | null
    address: string | null
    logo: PartnerDocument | null
    documents: {
      cacCertificate: PartnerDocument | null
      vatCertificate: PartnerDocument | null
      ssaaLicense: PartnerDocument | null
    }
  }
  contacts: {
    primaryContact: PartnerContact | null
    secondaryContact: PartnerContact | null
  }
  locations: { locations: string[]; otherLocation: string | null }
}
export type PartnerBoard = {
  boardId: string
  name: string
  partnerCode: string
  location: string
  status: string
}
export type PartnerReason = { value: string; label: string; message?: string }
export type PartnerReasons = {
  documentRejection: PartnerReason[]
  suspension: PartnerReason[]
  deletion: PartnerReason[]
}
export type PartnerDocumentReview = {
  status: "APPROVED" | "REJECTED"
  reason?: string
  note?: string
}

export type { PartnerStatus } from "@/types/status"
