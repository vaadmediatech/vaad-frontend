export const serviceRequestTypes = [
  "Print",
  "Radio",
  "Television",
  "ARCON vetting",
  "Digital Marketing",
] as const

export type ServiceRequestType = (typeof serviceRequestTypes)[number]

export type ServiceRequestContact = {
  name: string
  phone: string
  company: string
  email: string
}

export type ServiceInformationField = {
  label: string
  value: string
}

export type ServiceRequestDocument = {
  label: string
  fileName: string
  size: string
  uploadedAt: string
}

export type ServiceRequest = {
  id: string
  name: string
  email: string
  date: string
  serviceType: ServiceRequestType
  contact: ServiceRequestContact
  serviceInformation: ServiceInformationField[]
  documents?: ServiceRequestDocument[]
}
