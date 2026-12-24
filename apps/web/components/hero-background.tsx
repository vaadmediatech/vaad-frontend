import { cn } from "@vaad/ui/lib/utils"
import Image, { type StaticImageData } from "next/image"
import type { ReactNode } from "react"

export type HeroBackgroundProps = {
  image: StaticImageData | string
  children: ReactNode
  className?: string
  priority?: boolean
}

/** Decorative image and gradient for public page heroes. */
export function HeroBackground({
  image,
  children,
  className,
  priority = false,
}: HeroBackgroundProps) {
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden bg-black pt-20 text-white md:pt-40",
        className
      )}
    >
      <Image
        src={image}
        alt=""
        placeholder={typeof image === "string" ? "empty" : "blur"}
        blurDataURL={typeof image === "string" ? undefined : image.blurDataURL}
        fill
        priority={priority}
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-black/80 to-black/60"
      />
      {children}
    </section>
  )
}
