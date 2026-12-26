"use server"

import { createServerPublicApiClient } from "@/lib/api-server"

import {
  type ServiceQuote,
  serviceQuoteSchema,
} from "../../schemas/service-quote"
import { marketingEndpoints } from "../endpoint"

function createInterest(values: ServiceQuote) {
  const objective =
    values.campaignObjective === "Other"
      ? values.campaignObjectiveOther
      : values.campaignObjective
  const duration =
    values.campaignDuration === "Other"
      ? values.campaignDurationOther
      : values.campaignDuration

  return [
    `Service requested: ${values.mediaType}`,
    `Company address: ${values.companyAddress}`,
    `Target audience: ${values.targetAudience}`,
    `Campaign objective: ${objective}`,
    `Commencement date: ${values.commencementDate}`,
    `Campaign budget range: ${values.campaignBudget}`,
    `Deliverables/KPIs: ${values.deliverables}`,
    `Campaign timing: ${values.campaignTiming}`,
    `Campaign duration: ${duration}`,
    `Desired consumer action: ${values.desiredConsumerAction}`,
    `Campaign details: ${values.campaignDetails || "Not provided"}`,
    `Contact company: ${values.contactCompany || "Not provided"}`,
  ].join("\n")
}

/** Submits the public service quote form through the media plan request API. */
export async function submitServiceQuote(input: ServiceQuote) {
  const values = serviceQuoteSchema.parse(input)
  const client = createServerPublicApiClient()

  await client.post(marketingEndpoints.mediaPlanRequest, {
    name: values.contactName,
    email: values.email,
    phoneNumber: values.phoneNumber,
    companyName: values.brandName,
    location: values.locationScope,
    interest: createInterest(values),
  })
}
