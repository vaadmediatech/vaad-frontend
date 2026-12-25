const commission = "/settings/commission"

export const commissionEndpoints = {
  settings: commission,
  booking: `${commission}/booking`,
  referral: `${commission}/referral`,
} as const
