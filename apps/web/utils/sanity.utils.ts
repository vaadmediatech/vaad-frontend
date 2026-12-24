import { SanityImageSource } from "@sanity/image-url"

import { urlFor } from "@/sanity/lib/image"

export function getImageUrl(
  imageAsset: SanityImageSource | null | undefined,
  options?: {
    width?: number
    height?: number
    fallback?: string
  }
): string {
  const { width, height, fallback = "" } = options || {}

  if (!imageAsset) return fallback

  let builder = urlFor(imageAsset)

  if (width) builder = builder.width(width)
  if (height) builder = builder.height(height)

  return builder.url()
}

export function getImageUrlWithDimensions(
  imageAsset: SanityImageSource | null | undefined,
  width: number,
  height: number,
  fallback: string = ""
): string {
  if (!imageAsset) return fallback
  return urlFor(imageAsset).width(width).height(height).url()
}
