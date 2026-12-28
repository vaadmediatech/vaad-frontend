export const serviceRequestTypes = [
  "PRINT",
  "RADIO",
  "TELEVISION",
  "DIGITAL_MARKETING",
  "ARCON_VETTING",
] as const

export type ServiceRequestType = (typeof serviceRequestTypes)[number]

export type ServiceRequestMetric = {
  value: number
  lastWeekValue: number
  changePercent: number | null
}

export type ServiceRequestStats = {
  allServices: ServiceRequestMetric
  print: ServiceRequestMetric
  television: ServiceRequestMetric
  radio: ServiceRequestMetric
  digitalMarketing: ServiceRequestMetric
  arconVetting: ServiceRequestMetric
}

export type ServiceRequestRow = {
  serviceRequestId: string
  name: string
  email: string
  date: string
  serviceType: ServiceRequestType
  serviceTypeLabel: string
}

export type ServiceRequestParams = {
  page: number
  limit: number
  search?: string
  serviceType?: ServiceRequestType
  from?: string
  to?: string
}

export type ServiceRequestContact = {
  name: string
  phone: string | null
  company: string | null
  email: string
}

export type ServiceQuoteDetails = {
  brandName: string | null
  companyAddress: string | null
  campaignObjective: string | null
  campaignBudget: string | null
  campaignTiming: string | null
  desiredConsumerAction: string | null
  location: string | null
  targetAudience: string | null
  commencementDate: string | null
  deliverables: string | null
  campaignDuration: string | null
  mediaType: string | null
  campaignDetails: string | null
}

export type ArconDetails = {
  companyName: string | null
  companyAddress: string | null
  applicantType: string | null
  brandName: string | null
  campaignTitle: string | null
  proposedStartDate: string | null
  advertisingMedium: string | null
  arconRenewal: boolean | null
  campaignStartDate: string | null
  campaignEndDate: string | null
}

export type ServiceRequestDocument = {
  key: string
  label: string
  url: string
  name: string
  size: number
  contentType: string
  uploadedAt: string
}

export type ServiceRequestDetails = {
  serviceRequestId: string
  serviceType: ServiceRequestType
  serviceTypeLabel: string
  date: string
  contact: ServiceRequestContact
  quote: ServiceQuoteDetails | null
  arcon: ArconDetails | null
  documents: ServiceRequestDocument[]
}
