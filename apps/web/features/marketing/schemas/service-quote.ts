import { z } from "zod"

import {
  campaignBudgets,
  campaignDurations,
  campaignObjectives,
  campaignTimings,
  serviceLocations,
  serviceMediaTypes,
} from "../constants/service-quote"

const nonEmptyText = (label: string) =>
  z.string().trim().min(1, `Enter ${label}.`)

export const serviceQuoteSchema = z
  .object({
    brandName: nonEmptyText("your brand or company name"),
    companyAddress: nonEmptyText("your company address"),
    locationScope: z.union([z.enum(serviceLocations), z.literal("")]),
    targetAudience: nonEmptyText("your target audience"),
    campaignObjective: z.enum(campaignObjectives),
    campaignObjectiveOther: z.string().trim(),
    commencementDate: z.string().min(1, "Choose a commencement date."),
    campaignBudget: z.enum(campaignBudgets),
    deliverables: nonEmptyText("your deliverables or KPIs"),
    campaignTiming: z.enum(campaignTimings),
    campaignDuration: z.enum(campaignDurations),
    campaignDurationOther: z.string().trim(),
    desiredConsumerAction: nonEmptyText("the desired consumer action"),
    mediaType: z.union([z.enum(serviceMediaTypes), z.literal("")]),
    campaignDetails: z.string().trim(),
    contactName: nonEmptyText("your name"),
    contactCompany: z.string().trim(),
    phoneNumber: nonEmptyText("your phone or WhatsApp number"),
    email: z.email("Enter a valid email address.").trim(),
  })
  .superRefine((values, context) => {
    if (!values.mediaType) {
      context.addIssue({
        code: "custom",
        path: ["mediaType"],
        message: "Select a media type.",
      })
    }
    if (!values.locationScope) {
      context.addIssue({
        code: "custom",
        path: ["locationScope"],
        message: "Select a location or scope.",
      })
    }
    if (
      values.campaignObjective === "Other" &&
      !values.campaignObjectiveOther
    ) {
      context.addIssue({
        code: "custom",
        path: ["campaignObjectiveOther"],
        message: "Describe your campaign objective.",
      })
    }
    if (values.campaignDuration === "Other" && !values.campaignDurationOther) {
      context.addIssue({
        code: "custom",
        path: ["campaignDurationOther"],
        message: "Describe your campaign duration.",
      })
    }
  })

export type ServiceQuote = z.infer<typeof serviceQuoteSchema>

export const emptyServiceQuote: ServiceQuote = {
  brandName: "",
  companyAddress: "",
  locationScope: "",
  targetAudience: "",
  campaignObjective: "Launch product",
  campaignObjectiveOther: "",
  commencementDate: "",
  campaignBudget: "Below ₦1M",
  deliverables: "",
  campaignTiming: "1st Quarter",
  campaignDuration: "1 month",
  campaignDurationOther: "",
  desiredConsumerAction: "",
  mediaType: "",
  campaignDetails: "",
  contactName: "",
  contactCompany: "",
  phoneNumber: "",
  email: "",
}
