import type { StaticImageData } from "next/image"

import { HeroBackground } from "@/components/hero-background"
import { images } from "@/constants/images"

export function ContentHero({
  title,
  description,
  image,
}: {
  title: string
  description: string
  image?: StaticImageData
}) {
  return (
    <HeroBackground image={image ?? images.hero}>
      <HeroBackground.Container>
        <HeroBackground.Title>{title}</HeroBackground.Title>
        <HeroBackground.Description>{description}</HeroBackground.Description>
      </HeroBackground.Container>
    </HeroBackground>
  )
}
