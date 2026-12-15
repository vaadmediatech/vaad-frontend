"use client"

import { cn } from "cn"
import { type ImgHTMLAttributes, useCallback, useState } from "react"

export type ShimmerImageProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "alt" | "className" | "loading"
> & {
  src: string
  alt: string
  className?: string
  objectFit?: "cover" | "contain"
  loading?: "lazy" | "eager"
}

export function ShimmerImage(props: ShimmerImageProps) {
  // Reset loading state when the requested image changes.
  return (
    <ImageWithPlaceholder
      key={JSON.stringify([props.src, props.srcSet, props.sizes])}
      {...props}
    />
  )
}

function ImageWithPlaceholder({
  src,
  alt,
  className,
  objectFit = "cover",
  loading = "lazy",
  onLoad,
  onError,
  ...props
}: ShimmerImageProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    "loading"
  )
  const imageRef = useCallback((image: HTMLImageElement | null) => {
    // Cached images can finish before React attaches the load listener.
    if (image?.complete) {
      setStatus(image.naturalWidth > 0 ? "loaded" : "error")
    }
  }, [])

  return (
    <div
      className={cn("group/shimmer-image relative overflow-hidden", className)}
      data-status={status}
    >
      <div
        aria-hidden="true"
        className="vaad-image-shimmer pointer-events-none absolute inset-0 z-1 transition-opacity duration-700 ease-out group-data-[status=error]/shimmer-image:opacity-0 group-data-[status=loaded]/shimmer-image:opacity-0 motion-reduce:transition-none"
      />
      <img
        {...props}
        ref={imageRef}
        src={src}
        alt={alt}
        loading={loading}
        onLoad={(event) => {
          setStatus("loaded")
          onLoad?.(event)
        }}
        onError={(event) => {
          setStatus("error")
          onError?.(event)
        }}
        className={cn(
          "h-full w-full opacity-0 transition-opacity duration-500 ease-out group-data-[status=error]/shimmer-image:opacity-100 group-data-[status=loaded]/shimmer-image:opacity-100 motion-reduce:transition-none",
          objectFit === "cover" ? "object-cover" : "object-contain"
        )}
      />
    </div>
  )
}
