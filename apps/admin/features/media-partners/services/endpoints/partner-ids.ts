const partnerIds = "/media-partner-ids/admins"

export const partnerIdEndpoints = {
  list: partnerIds,
  options: `${partnerIds}/options`,
  detail: (id: string) => `${partnerIds}/${encodeURIComponent(id)}`,
} as const
