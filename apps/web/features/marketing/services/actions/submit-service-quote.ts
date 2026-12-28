"use server"

import { createServerPublicApiClient } from "@/lib/api-server"

import {
  type ServiceQuote,
  serviceQuoteSchema,
} from "../../schemas/service-quote"
import { marketingEndpoints } from "../endpoint"

/** Submits a public quick quote to the service requests API. */
export async function submitServiceQuote(input: ServiceQuote) {
  const values = serviceQuoteSchema.parse(input)
  const client = createServerPublicApiClient()

  const mediaTypes = {
    Print: "PRINT",
    Television: "TELEVISION",
    Radio: "RADIO",
    "Digital Marketing": "DIGITAL_MARKETING",
  } as const
  const objective =
    values.campaignObjective === "Other"
      ? values.campaignObjectiveOther
      : values.campaignObjective
  const duration =
    values.campaignDuration === "Other"
      ? values.campaignDurationOther
      : values.campaignDuration

  await client.post(marketingEndpoints.quote, {
    mediaType: mediaTypes[values.mediaType as keyof typeof mediaTypes],
    brandName: values.brandName,
    companyAddress: values.companyAddress,
    campaignObjective: objective,
    campaignBudget: values.campaignBudget,
    campaignTiming: values.campaignTiming,
    desiredConsumerAction: values.desiredConsumerAction,
    location: values.locationScope,
    targetAudience: values.targetAudience,
    commencementDate: values.commencementDate,
    deliverables: values.deliverables,
    campaignDuration: duration,
    campaignDetails: values.campaignDetails || undefined,
    contact: {
      name: values.contactName,
      phone: values.phoneNumber,
      company: values.contactCompany || undefined,
      email: values.email,
    },
  })
}
