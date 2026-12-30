import { createPageMetadata } from "@vaad/seo"

import { HeroBackground } from "@/components/hero-background"
import { videos } from "@/constants/videos"
import { BillboardSearch } from "@/features/billboards/components/billboard-search"
import { BillboardSections } from "@/features/home/components/billboard-sections"
import { ClientSection } from "@/features/home/components/client-section"
import { QuoteSection } from "@/features/home/components/quote-section"
import { TestimonialSection } from "@/features/home/components/testimonial-section"
import { TrafficSection } from "@/features/home/components/traffic-section"

export const metadata = createPageMetadata({
  title: "Outdoor Advertising in Nigeria",
  description:
    "Discover and book billboards across Nigeria. Find outdoor advertising for your campaign with VAAD+.",
  path: "/",
})

export default function HomePage() {
  return (
    <>
      <HeroBackground priority video={videos.hero}>
        <HeroBackground.Container className="flex min-h-[340px] flex-col justify-center pb-22 md:min-h-[calc(80svh-9rem)] md:pb-20">
          <HeroBackground.Title>
            Find It, Book It,
            <br /> Go Live!
          </HeroBackground.Title>
          <HeroBackground.Description>
            Tell us your location, media type, campaign duration and budget.
            VAAD+ will recommend suitable OOH opportunities and provide a quote.
          </HeroBackground.Description>
          <div className="mt-8">
            <BillboardSearch />
          </div>
        </HeroBackground.Container>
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
