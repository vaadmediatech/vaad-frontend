import type { z } from "zod"

import type {
  locationSchema,
  RegistrationFormValues,
} from "./schemas/registration"
export type PartnerVerificationStatus =
  "NOT_SUBMITTED" | "PENDING" | "APPROVED" | "REJECTED"

export type PartnerUploadKind =
  "LOGO" | "CAC_CERTIFICATE" | "VAT_CERTIFICATE" | "SSAA_LICENSE"

export type PartnerRegistrationFile = {
  fileUrl: string
  url: string
  name: string
  size: number
  contentType: string
  uploadedAt: string
  label?: string
  review?: {
    status: "PENDING" | "APPROVED" | "REJECTED"
    reason: string | null
    reasonLabel: string | null
    message: string | null
    reviewedAt: string | null
  } | null
}

export type PartnerRegistrationContact = {
  fullName: string | null
  designation: string | null
  phoneNumber: string | null
  email: string | null
}

export type PartnerRegistrationResponse = {
  partnerCodes?: string[]
  partnerId: string
  verificationStatus: PartnerVerificationStatus
  verificationNote: string | null
  submittedAt: string | null
  verifiedAt: string | null
  business: {
    businessName: string | null
    businessType: string | null
    address: string | null
    logo: PartnerRegistrationFile | null
    documents: {
      cacCertificate: PartnerRegistrationFile | null
      vatCertificate: PartnerRegistrationFile | null
      ssaaLicense: PartnerRegistrationFile | null
    }
    complete: boolean
  }
  contacts: {
    primaryContact: PartnerRegistrationContact | null
    secondaryContact: PartnerRegistrationContact | null
    complete: boolean
  }
  locations: {
    locations: PartnerLocation[]
    otherLocation: string | null
    complete: boolean
  }
  sections?: {
    businessInformation: "INCOMPLETE" | "COMPLETE" | "SUBMITTED"
    contactDetails: "INCOMPLETE" | "COMPLETE" | "SUBMITTED"
    documentVerification: "NOT_SUBMITTED" | "PENDING" | "APPROVED" | "REJECTED"
  }
  canEdit: boolean
  canSubmit: boolean
  missing: string[]
}

export type PartnerLocation = z.infer<typeof locationSchema>
export type PartnerBusinessPatch = {
  businessName?: string
  businessType?: string
  address?: string
  logoUrl?: string | null
  cacCertificateUrl?: string | null
  vatCertificateUrl?: string | null
  ssaaLicenseUrl?: string | null
}

export type PartnerContactInput = RegistrationFormValues["primaryContact"]
export type PartnerContactsPatch = {
  primaryContact?: PartnerContactInput
  secondaryContact?: PartnerContactInput | null
}

export type PartnerLocationsPatch = {
  locations: PartnerLocation[]
  otherLocation?: string
}
