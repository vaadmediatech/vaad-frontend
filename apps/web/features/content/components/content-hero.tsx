import { HeroBackground } from "@/components/hero-background"
import { images } from "@/constants/images"

export function ContentHero({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <HeroBackground image={images.hero}>
      <div className="mx-auto max-w-[1600px] px-6 pt-32 pb-12 md:px-12 md:pt-40 md:pb-16 lg:px-20">
        <h1 className="text-3xl font-bold md:text-5xl">{title}</h1>
        <p className="mt-4 text-base text-white/90">{description}</p>
      </div>
    </HeroBackground>
  )
}
