import { cn } from "@vaad/ui/lib/utils"
import Image, { type StaticImageData } from "next/image"
import type { ComponentPropsWithoutRef, ReactNode } from "react"

import { HeroVideoBackground } from "./hero-video-background"

export type HeroBackgroundProps = {
  image?: StaticImageData | string
  video?: string
  children: ReactNode
  className?: string
  priority?: boolean
}

type HeroContainerProps = ComponentPropsWithoutRef<"div">
type HeroTitleProps = ComponentPropsWithoutRef<"h1">
type HeroDescriptionProps = ComponentPropsWithoutRef<"p">

/** Decorative image or video and gradient for public page heroes. */
function HeroBackgroundRoot({
  image,
  video,
  children,
  className,
  priority = false,
}: HeroBackgroundProps) {
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden bg-black pt-32 text-white md:pt-40",
        className
      )}
    >
      {video ? (
        <HeroVideoBackground src={video} />
      ) : image ? (
        <Image
          src={image}
          alt=""
          placeholder={typeof image === "string" ? "empty" : "blur"}
          blurDataURL={
            typeof image === "string"
              ? undefined
              : (image?.blurDataURL ?? undefined)
          }
          fill
          priority={priority}
          sizes="100vw"
          className="-z-20 object-cover"
        />
      ) : null}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-black/80 to-black/60"
      />
      {children}
    </section>
  )
}

function HeroContainer({ className, ...props }: HeroContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto max-w-[1600px] px-6 pb-12 md:px-12 md:pb-16 lg:px-20",
        className
      )}
      {...props}
    />
  )
}

function HeroTitle({ className, ...props }: HeroTitleProps) {
  return (
    <h1
      className={cn(
        "text-3xl leading-tight font-bold tracking-tight sm:text-6xl md:text-5xl lg:text-7xl",
        className
      )}
      {...props}
    />
  )
}

function HeroDescription({ className, ...props }: HeroDescriptionProps) {
  return (
    <p
      className={cn("mt-4 text-base text-white/90 md:text-lg", className)}
      {...props}
    />
  )
}

export const HeroBackground = Object.assign(HeroBackgroundRoot, {
  Container: HeroContainer,
  Title: HeroTitle,
  Description: HeroDescription,
})
