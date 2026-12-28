import { z } from "zod"

import {
  arconAdvertisingMedia,
  arconApplicantTypes,
  arconRenewalOptions,
} from "../constants/arcon-vetting"

const requiredText = (label: string) =>
  z.string().trim().min(1, `Enter ${label}.`)

export const arconVettingSchema = z.object({
  companyBusinessName: requiredText("your company or business name"),
  companyAddress: requiredText("your company address"),
  applicantType: z.enum(arconApplicantTypes),
  brandProductName: requiredText("your brand or product name"),
  campaignTitle: requiredText("your campaign title"),
  proposedCampaignStartDate: requiredText("a proposed campaign start date"),
  advertisingMedium: z.enum(arconAdvertisingMedia),
  arconRenewal: z.enum(arconRenewalOptions),
  campaignDurationStartDate: requiredText("a campaign start date"),
  campaignDurationEndDate: requiredText("a campaign end date"),
  contactName: requiredText("your name"),
  contactCompany: requiredText("your company"),
  phoneNumber: requiredText("your phone or WhatsApp number"),
  email: z.email("Enter a valid email address.").trim(),
})

export type ArconVettingFormValues = z.infer<typeof arconVettingSchema>

export const arconVettingSubmissionSchema = arconVettingSchema.extend({
  authorizationLetterUrl: z.url(),
  creativeMaterialUrl: z.url(),
})

export type ArconVettingSubmission = z.infer<
  typeof arconVettingSubmissionSchema
>

export const emptyArconVettingForm: ArconVettingFormValues = {
  companyBusinessName: "",
  companyAddress: "",
  applicantType: "Advertiser",
  brandProductName: "",
  campaignTitle: "",
  proposedCampaignStartDate: "",
  advertisingMedium: arconAdvertisingMedia[0],
  arconRenewal: "Yes",
  campaignDurationStartDate: "",
  campaignDurationEndDate: "",
  contactName: "",
  contactCompany: "",
  phoneNumber: "",
  email: "",
}
