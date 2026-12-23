import { HeroBackground } from "@/components/hero-background"
import { images } from "@/constants/images"

export function CheckoutHero({ title = "Review Your Booking", description = "Confirm your selected billboards and complete payment to secure your campaign." }: { title?: string; description?: string }) {
  return (
    <HeroBackground image={images.hero}>
      <div className="mx-auto max-w-[1600px] px-6 pb-12 md:px-12 md:pb-16 lg:px-20">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-sm text-white/85 md:text-base">
          {description}
        </p>
      </div>
    </HeroBackground>
  )
}
