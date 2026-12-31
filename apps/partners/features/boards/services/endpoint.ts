const boards = "/billboards/media-partners"
export const boardEndpoints = {
  search: `${boards}/search`,
  create: `${boards}/partners`,
  detail: (id: string) => `${boards}/${encodeURIComponent(id)}`,
} as const
