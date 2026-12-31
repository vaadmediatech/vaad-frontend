import type { PartnerRegistrationResponse } from "../types"

export const previewRegistration: PartnerRegistrationResponse = {
  partnerId: "local-registration-preview",
  verificationStatus: "NOT_SUBMITTED",
  verificationNote: null,
  submittedAt: null,
  verifiedAt: null,
  business: {
    businessName: null,
    businessType: null,
    address: null,
    logo: null,
    documents: {
      cacCertificate: null,
      vatCertificate: null,
      ssaaLicense: null,
    },
    complete: false,
  },
  contacts: {
    primaryContact: null,
    secondaryContact: null,
    complete: false,
  },
  locations: { locations: [], otherLocation: null, complete: false },
  sections: {
    businessInformation: "INCOMPLETE",
    contactDetails: "INCOMPLETE",
    documentVerification: "NOT_SUBMITTED",
  },
  canEdit: true,
  canSubmit: false,
  missing: [],
}
export const submittedPreview: PartnerRegistrationResponse = {
  ...previewRegistration,
  verificationStatus: "PENDING",
  canEdit: false,
  sections: {
    businessInformation: "SUBMITTED",
    contactDetails: "SUBMITTED",
    documentVerification: "PENDING",
  },
}
