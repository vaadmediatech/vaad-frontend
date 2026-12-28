"use server"

import { createServerApiClient } from "@/lib/api-server"

import {
  type ArconVettingSubmission,
  arconVettingSubmissionSchema,
} from "../../schemas/arcon-vetting"
import { marketingEndpoints } from "../endpoint"

/** Submits an ARCON vetting request for the signed-in customer. */
export async function submitArconVetting(input: ArconVettingSubmission) {
  const values = arconVettingSubmissionSchema.parse(input)
  const client = await createServerApiClient()

  await client.post(marketingEndpoints.arconVetting, {
    companyName: values.companyBusinessName,
    companyAddress: values.companyAddress,
    applicantType: values.applicantType,
    brandName: values.brandProductName,
    campaignTitle: values.campaignTitle,
    proposedStartDate: values.proposedCampaignStartDate,
    advertisingMedium: values.advertisingMedium,
    arconRenewal: values.arconRenewal === "Yes",
    campaignStartDate: values.campaignDurationStartDate,
    campaignEndDate: values.campaignDurationEndDate,
    authorizationLetterUrl: values.authorizationLetterUrl,
    creativeMaterialUrl: values.creativeMaterialUrl,
    contact: {
      name: values.contactName,
      phone: values.phoneNumber,
      company: values.contactCompany,
      email: values.email,
    },
  })
}
