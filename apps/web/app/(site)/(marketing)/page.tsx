import { HeroBackground } from "@/components/hero-background"
import { images } from "@/constants/images"
import { BillboardSearch } from "@/features/billboards/components/billboard-search"
import { BillboardSections } from "@/features/home/components/billboard-sections"
import { ClientSection } from "@/features/home/components/client-section"
import { QuoteSection } from "@/features/home/components/quote-section"
import { TestimonialSection } from "@/features/home/components/testimonial-section"
import { TrafficSection } from "@/features/home/components/traffic-section"

export default function HomePage() {
  return (
    <>
      <HeroBackground priority image={images.hero}>
        <div className="mx-auto flex min-h-[420px] max-w-[1600px] flex-col justify-center px-6 pt-20 pb-12 md:min-h-[80svh] md:px-12 md:pt-28 md:pb-20 lg:px-20">
          <h1 className="text-5xl leading-tight font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Find It, Book It,
            <br /> Go Live!
          </h1>
          <p className="mt-4 text-base text-white/85 md:text-lg">
            Tell us your location, media type, campaign duration and budget.
            VAAD+ will recommend suitable OOH opportunities and provide a quote.
          </p>
          <div className="mt-8">
            <BillboardSearch />
          </div>
        </div>
      </HeroBackground>
      <ClientSection />
      <TrafficSection />
      <div id="billboards">
        <BillboardSections />
      </div>
      <TestimonialSection />
      <QuoteSection />
    </>
  )
}
