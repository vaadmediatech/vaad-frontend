export type PartnerOption = {
  _id: string
  email: string
  fullName: string
  businessName: string
  status: string
  verificationStatus?: string
}

export type PartnerDetails = PartnerOption & {
  partnerId: string
  address?: string
  city?: string
  state?: string
  country?: string
}
