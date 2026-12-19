export const partnerEndpoints = {
  options: "/media-partners/admins/options",
  detail: (id: string) => `/media-partners/admins/${encodeURIComponent(id)}`,
} as const
