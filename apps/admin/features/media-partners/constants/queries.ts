export const partnerKeys = {
  all: ["media-partners"] as const,
  byCode: (code: string) => ["media-partners", "code", code] as const,
  options: ["media-partners", "options"] as const,
  detail: (id: string) => ["media-partners", "detail", id] as const,
}
