export const mediaPartner = "/media-partners/admins"

const mediaPartnerId = (id: string) =>
  `${mediaPartner}/${encodeURIComponent(id)}`

export const partnerEndpoints = {
  list: `${mediaPartner}`,
  stats: `${mediaPartner}/stats`,
  export: `${mediaPartner}/export`,
  reasons: `${mediaPartner}/reasons`,
  registration: (id: string) => `${mediaPartnerId(id)}/registration`,
  boards: (id: string) => `${mediaPartnerId(id)}/boards`,
  review: (id: string, kind: string) =>
    `${mediaPartnerId(id)}/documents/${encodeURIComponent(kind)}/review`,
  verification: (id: string) => `${mediaPartnerId(id)}/verification`,
  suspend: (id: string) => `${mediaPartnerId(id)}/suspend`,
  reactivate: (id: string) => `${mediaPartnerId(id)}/reactivate`,
  options: `${mediaPartner}/options`,
  detail: (id: string) => `${mediaPartnerId(id)}`,
} as const
