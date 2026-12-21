export const partnerKeys = {
  list: (params: import("../types").PartnerParams) =>
    ["media-partners", "list", params] as const,
  stats: ["media-partners", "stats"] as const,
  registration: (id: string) => ["media-partners", "registration", id] as const,
  boards: (id: string, page: number, limit: number) =>
    ["media-partners", "boards", id, page, limit] as const,
  reasons: ["media-partners", "reasons"] as const,
  all: ["media-partners"] as const,
  byCode: (code: string) => ["media-partners", "code", code] as const,
  options: ["media-partners", "options"] as const,
  detail: (id: string) => ["media-partners", "detail", id] as const,
}
