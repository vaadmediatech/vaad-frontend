import type { ServiceRequest, ServiceRequestType } from "../types"

const arconDocuments = [
  {
    label: "Advertiser's authorization letter",
    fileName: "Advertiser's authorization letter.pdf",
    size: "1.2 MB",
    uploadedAt: "12 Oct 2026, 10:24 AM",
  },
  {
    label: "Advertising artwork or creative material",
    fileName: "Advertising artwork or creative material.pdf",
    size: "1.2 MB",
    uploadedAt: "12 Oct 2026, 10:24 AM",
  },
]

function getServiceInformation(
  serviceType: ServiceRequestType,
  companyName: string
) {
  if (serviceType === "ARCON vetting")
    return [
      { label: "Company or business name", value: companyName },
      {
        label: "Company Address",
        value: "12 Adeola Odeku Street, Victoria Island, Lagos",
      },
      { label: "Applicant Type", value: "Advertiser" },
      { label: "Brand or product name", value: companyName },
      { label: "Campaign Title", value: "Launch product" },
      { label: "Proposed campaign start date", value: "1 Aug 2026" },
      {
        label: "Advertising medium",
        value: "Outdoor advertising and billboards",
      },
      { label: "ARCON Renewal", value: "Yes" },
      { label: "Campaign Duration", value: "Oct 1, 2026 – Nov 12, 2026" },
    ]

  return [
    { label: "Brand/Company Name", value: companyName },
    { label: "Company Address", value: "Lagos, Nigeria" },
    { label: "Campaign Objective", value: "Sales" },
    { label: "Campaign budget", value: "₦9,000,000" },
    { label: "Campaign timing", value: "2 weeks" },
    { label: "Desired Consumer Action", value: "Sales generation" },
    { label: "Location/Scope", value: "Lagos" },
    { label: "Target Audience", value: "Business owners" },
    { label: "Commencement date", value: "1 Aug 2026" },
    { label: "Deliverables/KPIs", value: "—" },
    { label: "Campaign Duration", value: "2 weeks" },
    { label: "Media Type", value: serviceType },
    { label: "Campaign Details/Description", value: "—" },
  ]
}

const entries: {
  id: string
  name: string
  email: string
  date: string
  serviceType: ServiceRequestType
  company: string
  phone: string
}[] = [
  {
    id: "SR-001",
    name: "John Doe",
    email: "johndoe@company.com",
    date: "2026-02-28",
    serviceType: "Print",
    company: "Skyline",
    phone: "080763542652",
  },
  {
    id: "SR-002",
    name: "John Doe",
    email: "johndoe@company.com",
    date: "2026-02-28",
    serviceType: "Radio",
    company: "Skyline",
    phone: "080763542652",
  },
  {
    id: "SR-003",
    name: "John Doe",
    email: "johndoe@company.com",
    date: "2026-02-28",
    serviceType: "Television",
    company: "Skyline",
    phone: "080763542652",
  },
  {
    id: "SR-004",
    name: "John Doe",
    email: "johndoe@company.com",
    date: "2026-02-28",
    serviceType: "ARCON vetting",
    company: "Chivita Foods Nigeria Ltd",
    phone: "080763542652",
  },
  {
    id: "SR-005",
    name: "John Doe",
    email: "johndoe@company.com",
    date: "2026-02-28",
    serviceType: "Digital Marketing",
    company: "Skyline",
    phone: "080763542652",
  },
  {
    id: "SR-006",
    name: "John Doe",
    email: "johndoe@company.com",
    date: "2026-02-27",
    serviceType: "Print",
    company: "Skyline",
    phone: "080763542652",
  },
  {
    id: "SR-007",
    name: "John Doe",
    email: "johndoe@company.com",
    date: "2026-02-27",
    serviceType: "Radio",
    company: "Skyline",
    phone: "080763542652",
  },
  {
    id: "SR-008",
    name: "John Doe",
    email: "johndoe@company.com",
    date: "2026-02-27",
    serviceType: "Television",
    company: "Skyline",
    phone: "080763542652",
  },
  {
    id: "SR-009",
    name: "John Doe",
    email: "johndoe@company.com",
    date: "2026-02-27",
    serviceType: "ARCON vetting",
    company: "Chivita Foods Nigeria Ltd",
    phone: "080763542652",
  },
  {
    id: "SR-010",
    name: "John Doe",
    email: "johndoe@company.com",
    date: "2026-02-27",
    serviceType: "Digital Marketing",
    company: "Skyline",
    phone: "080763542652",
  },
]

export const mockServiceRequests: ServiceRequest[] = entries.map((entry) => ({
  id: entry.id,
  name: entry.name,
  email: entry.email,
  date: entry.date,
  serviceType: entry.serviceType,
  contact: {
    name: entry.name,
    phone: entry.phone,
    company: entry.company,
    email: entry.email,
  },
  serviceInformation: getServiceInformation(entry.serviceType, entry.company),
  ...(entry.serviceType === "ARCON vetting"
    ? { documents: arconDocuments }
    : {}),
}))

export function getMockServiceRequest(id: string) {
  return mockServiceRequests.find((request) => request.id === id)
}
