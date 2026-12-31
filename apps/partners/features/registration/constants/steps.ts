import type { FieldPath } from "react-hook-form"

import type { RegistrationFormValues } from "../schemas/registration"
import type { PartnerRegistrationResponse } from "../types"

export const steps = [
  "business-information",
  "contact-information",
  "business-location",
] as const
export type RegistrationStep = (typeof steps)[number]

export const stepFields = {
  "business-information": [
    "businessName",
    "address",
    "logo",
    "cacCertificate",
    "vatCertificate",
    "ssaaLicense",
  ],
  "contact-information": [
    "primaryContact.fullName",
    "primaryContact.designation",
    "primaryContact.phoneNumber",
    "primaryContact.email",
    "secondaryContact.fullName",
    "secondaryContact.designation",
    "secondaryContact.phoneNumber",
    "secondaryContact.email",
  ],
  "business-location": ["locations", "otherLocation"],
} as const satisfies Record<
  RegistrationStep,
  readonly FieldPath<RegistrationFormValues>[]
>

export function firstIncompleteStep(
  data: PartnerRegistrationResponse
): RegistrationStep {
  if (data.canSubmit) return "business-location"
  if (
    !data.business.complete ||
    data.sections?.businessInformation === "INCOMPLETE" ||
    data.sections?.documentVerification === "REJECTED"
  )
    return "business-information"
  if (!data.contacts.complete || data.sections?.contactDetails === "INCOMPLETE")
    return "contact-information"
  return "business-location"
}
