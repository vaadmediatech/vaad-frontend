import type { Route } from "next"

export function getExploreBoardsHref({
  mediaType,
  productType,
}: {
  mediaType: string
  productType?: string
}): Route {
  const params = new URLSearchParams({ media: mediaType })
  if (productType) params.set("product", productType)
  return `/explore?${params.toString()}` as Route
}
