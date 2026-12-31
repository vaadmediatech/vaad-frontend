import { z } from "zod"

import type {
  PartnerBusinessPatch,
  PartnerContactInput,
  PartnerContactsPatch,
  PartnerLocationsPatch,
  PartnerRegistrationFile,
  PartnerRegistrationResponse,
} from "../types"

export const locationSchema = z.enum([
  "LAGOS",
  "ABUJA",
  "KANO",
  "PORT_HARCOURT",
  "ONITSHA",
  "ABA",
  "OTHER",
])
export const registrationFileSchema = z.object({
  fileUrl: z.string().min(1),
  url: z.string().min(1),
  name: z.string().min(1),
  size: z.number().nonnegative(),
  contentType: z.string(),
  uploadedAt: z.string(),
})

const optionalEmail = z
  .string()
  .max(254)
  .refine((value) => !value || z.email().safeParse(value).success, {
    message: "Enter a valid email address.",
  })

const completeContactSchema = z.object({
  fullName: z.string().trim().min(1).max(120),
  designation: z.string().trim().min(1).max(80),
  phoneNumber: z.string().trim().min(1).max(20),
  email: z.email(),
})

const contactSchema = z.object({
  fullName: z.string().max(120),
  designation: z.string().max(80),
  phoneNumber: z.string().max(20),
  email: optionalEmail,
})

export const registrationFormSchema = z
  .object({
    businessName: z.string().max(150),
    address: z.string().max(300),
    logo: registrationFileSchema.nullable(),
    cacCertificate: registrationFileSchema.nullable(),
    vatCertificate: registrationFileSchema.nullable(),
    ssaaLicense: registrationFileSchema.nullable(),
    primaryContact: contactSchema,
    secondaryContact: contactSchema,
    locations: z.array(locationSchema),
    otherLocation: z.string().max(100),
  })
  .superRefine((values, context) => {
    if (values.locations.includes("OTHER") && !values.otherLocation.trim())
      context.addIssue({
        code: "custom",
        path: ["otherLocation"],
        message: "Enter the other city or location.",
      })

    for (const [name, contact] of [
      ["primaryContact", values.primaryContact],
      ["secondaryContact", values.secondaryContact],
    ] as const) {
      const hasAnyValue = Object.values(contact).some((value) => value.trim())
      if (!hasAnyValue || completeContactSchema.safeParse(contact).success)
        continue
      const firstInvalidField = (
        ["fullName", "designation", "phoneNumber", "email"] as const
      ).find((field) => !contact[field].trim() || field === "email")
      context.addIssue({
        code: "custom",
        path: [name, firstInvalidField ?? "email"],
        message: `Complete all ${name === "primaryContact" ? "primary" : "secondary"} contact fields or clear them to skip.`,
      })
    }
  })

export type RegistrationFormValues = z.infer<typeof registrationFormSchema>

export const registrationSubmitSchema = z
  .object({
    businessName: z.string().trim().min(1).max(150),
    address: z.string().trim().min(1).max(300),
    cacCertificate: registrationFileSchema,
    vatCertificate: registrationFileSchema,
    ssaaLicense: registrationFileSchema,
    primaryContact: completeContactSchema,
    locations: z.array(locationSchema).min(1),
    otherLocation: z.string().trim().max(100),
  })
  .refine(
    (values) =>
      !values.locations.includes("OTHER") || !!values.otherLocation.trim(),
    { path: ["otherLocation"], message: "Enter the other city or location." }
  )

export function registrationValuesFromResponse(
  registration: PartnerRegistrationResponse
): RegistrationFormValues {
  const contactValues = (
    contact: PartnerRegistrationResponse["contacts"]["primaryContact"]
  ) => ({
    fullName: contact?.fullName ?? "",
    designation: contact?.designation ?? "",
    phoneNumber: contact?.phoneNumber ?? "",
    email: contact?.email ?? "",
  })

  return {
    businessName: registration.business.businessName ?? "",
    address: registration.business.address ?? "",
    logo: registration.business.logo,
    cacCertificate: registration.business.documents.cacCertificate,
    vatCertificate: registration.business.documents.vatCertificate,
    ssaaLicense: registration.business.documents.ssaaLicense,
    primaryContact: contactValues(registration.contacts.primaryContact),
    secondaryContact: contactValues(registration.contacts.secondaryContact),
    locations: registration.locations.locations,
    otherLocation: registration.locations.otherLocation ?? "",
  }
}

function completeContact(
  contact: RegistrationFormValues["primaryContact"]
): PartnerContactInput | null {
  const parsed = completeContactSchema.safeParse(contact)
  if (!parsed.success) return null
  return {
    ...parsed.data,
    phoneNumber: toApiPhoneNumber(parsed.data.phoneNumber),
  }
}

function isContactBlank(contact: RegistrationFormValues["primaryContact"]) {
  return Object.values(contact).every((value) => !value.trim())
}

export function toBusinessPatch(
  values: RegistrationFormValues,
  current: PartnerRegistrationResponse
): PartnerBusinessPatch {
  const patch: PartnerBusinessPatch = {}
  const businessName = values.businessName.trim()
  const savedBusinessName = current.business.businessName?.trim() ?? ""
  if (businessName !== savedBusinessName) patch.businessName = businessName
  const address = values.address.trim()
  const savedAddress = current.business.address?.trim() ?? ""
  if (address !== savedAddress) patch.address = address

  const fileChanges = [
    ["logoUrl", values.logo, current.business.logo],
    [
      "cacCertificateUrl",
      values.cacCertificate,
      current.business.documents.cacCertificate,
    ],
    [
      "vatCertificateUrl",
      values.vatCertificate,
      current.business.documents.vatCertificate,
    ],
    [
      "ssaaLicenseUrl",
      values.ssaaLicense,
      current.business.documents.ssaaLicense,
    ],
  ] as const

  for (const [key, value, saved] of fileChanges) {
    if (value?.fileUrl === saved?.fileUrl) continue
    patch[key] = value?.fileUrl ?? null
  }
  return patch
}

export function toContactsPatch(
  values: RegistrationFormValues,
  current: PartnerRegistrationResponse
): PartnerContactsPatch {
  const patch: PartnerContactsPatch = {}
  const primary = completeContact(values.primaryContact)
  const savedPrimary = current.contacts.primaryContact
  if (
    primary &&
    (primary.fullName !== savedPrimary?.fullName ||
      primary.designation !== savedPrimary?.designation ||
      primary.phoneNumber !== savedPrimary?.phoneNumber ||
      primary.email !== savedPrimary?.email)
  )
    patch.primaryContact = primary

  const secondary = completeContact(values.secondaryContact)
  const savedSecondary = current.contacts.secondaryContact
  if (secondary) {
    if (
      secondary.fullName !== savedSecondary?.fullName ||
      secondary.designation !== savedSecondary?.designation ||
      secondary.phoneNumber !== savedSecondary?.phoneNumber ||
      secondary.email !== savedSecondary?.email
    )
      patch.secondaryContact = secondary
  } else if (savedSecondary && isContactBlank(values.secondaryContact)) {
    patch.secondaryContact = null
  }
  return patch
}

export function toLocationsPatch(
  values: RegistrationFormValues,
  current: PartnerRegistrationResponse
): PartnerLocationsPatch | null {
  const hasOther = values.locations.includes("OTHER")
  const otherLocation = values.otherLocation.trim()
  if (hasOther && !otherLocation) return null
  const locationsUnchanged =
    values.locations.length === current.locations.locations.length &&
    values.locations.every((location) =>
      current.locations.locations.includes(location)
    )
  const otherUnchanged =
    !hasOther || otherLocation === (current.locations.otherLocation ?? "")
  if (locationsUnchanged && otherUnchanged) return null
  const patch: PartnerLocationsPatch = { locations: values.locations }
  if (hasOther) patch.otherLocation = otherLocation
  return patch
}

function toApiPhoneNumber(value: string) {
  const digits = value.replace(/\D/g, "")
  if (digits.startsWith("234"))
    return `+234${digits.slice(3).replace(/^0/, "")}`
  return `+234${digits.replace(/^0/, "")}`
}

export function missingRegistrationItems(values: RegistrationFormValues) {
  const missing: string[] = []
  if (!values.businessName.trim()) missing.push("OOH Media Agency Name")
  if (!values.address.trim()) missing.push("Business/Office Address")
  if (!values.cacCertificate) missing.push("CAC Certificate")
  if (!values.vatCertificate) missing.push("VAT Registration Certificate")
  if (!values.ssaaLicense)
    missing.push("State Signage and Advertisement Agencies License")
  if (!completeContact(values.primaryContact))
    missing.push("Primary Contact Person")
  if (values.locations.length === 0) missing.push("Billboard locations")
  else if (values.locations.includes("OTHER") && !values.otherLocation.trim())
    missing.push("Other city or location")
  return missing
}

export function toRegistrationFileValue(
  file: File,
  fileUrl: string,
  previewUrl?: string
): PartnerRegistrationFile {
  return {
    fileUrl,
    url: previewUrl ?? fileUrl,
    name: file.name,
    size: file.size,
    contentType: file.type,
    uploadedAt: new Date().toISOString(),
  }
}
