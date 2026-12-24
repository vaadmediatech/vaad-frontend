import { Button } from "@vaad/ui/components/button"
import { Eye, Goal } from "lucide-react"
import Image, { type StaticImageData } from "next/image"
import Link from "next/link"

import { images } from "@/constants/images"
import { ContentHero } from "@/features/content/components/content-hero"
import { QuoteSection } from "@/features/home/components/quote-section"

const capabilities = [
  {
    title: "For Advertisers & Agencies",
    description:
      "Advertisers can discover the right media opportunities, evaluate locations, check availability, request or confirm bookings, and manage campaigns with greater visibility and control.",
  },
  {
    title: "For Media Owners",
    description:
      "VAAD+ provides a digital marketplace to list, manage and monetise their OOH inventory while connecting their available media assets with a wider pool of advertisers and agencies.",
  },
  {
    title: "Our Coverage / Formats",
    description:
      "From billboards and digital screens to transit, bus shelters and other OOH formats, VAAD+ is building a connected marketplace for outdoor advertising.",
  },
  {
    title: "How We Work",
    description:
      "VAAD+ combines technology, data and OOH expertise to make outdoor advertising more accessible and measurable.",
  },
]

export function AboutPage() {
  return (
    <>
      <ContentHero
        title="About Us"
        description="VAAD+ combines technology, data and OOH expertise to make outdoor advertising more accessible and measurable."
      />
      <main className="mx-auto max-w-[1600px] space-y-20 px-6 py-12 md:space-y-32 md:px-12 md:py-16 lg:space-y-40 lg:px-20">
        <div className="space-y-16 md:space-y-32 lg:space-y-40">
          <AboutFeature image={images.about.about1} imagePosition="start">
            <p className="text-sm font-medium">Who We Are</p>
            <h2 className="mt-3 text-xl leading-snug font-semibold md:text-2xl">
              Powering the Future of Out-of-Home Advertising
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
              VAAD+ is an OOH marketplace and technology infrastructure platform
              operated by VAAD Media Ltd, connecting advertisers, agencies and
              media owners through a smarter, simpler and more transparent way
              to discover, plan, book and manage Out-of-Home advertising.
            </p>
            <BillboardLink />
          </AboutFeature>

          <AboutFeature image={images.about.about2} imagePosition="end">
            <h2 className="text-xl leading-snug font-semibold md:text-2xl">
              We are Building the Infrastructure Behind Smarter OOH
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
              VAAD+ brings advertisers, agencies and media owners into one
              connected digital ecosystem, making it easier to discover media
              opportunities, evaluate locations, check availability, manage
              bookings and track campaigns.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
              By combining technology, data and OOH expertise, we are
              modernising an industry that has traditionally relied on
              fragmented processes, manual communication and limited visibility.
            </p>
            <BillboardLink />
          </AboutFeature>

          <AboutFeature image={images.about.about3} imagePosition="start">
            <h2 className="text-xl leading-snug font-semibold md:text-2xl">
              What We Do
            </h2>
            <p className="mt-4 text-base leading-relaxed font-medium">
              Making OOH advertising simpler, smarter, and more accessible.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
              Through VAAD+, advertisers can discover the right media
              opportunities, evaluate locations, check availability, request or
              confirm bookings, and manage campaigns with greater visibility and
              control. VAAD+ combines OOH inventory with location data, audience
              insights, availability information, campaign management and
              performance reporting to help advertisers make better media
              decisions.
            </p>
            <BillboardLink />
          </AboutFeature>
        </div>

        <section
          aria-label="Our mission and vision"
          className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-5"
        >
          <PurposeCard
            icon={<Goal aria-hidden="true" className="size-5" />}
            title="Our Mission"
          >
            We are transforming the traditional OOH buying experience by
            bringing media inventory, location intelligence, availability,
            booking, campaign management and reporting into one connected
            platform.
          </PurposeCard>
          <PurposeCard
            icon={<Eye aria-hidden="true" className="size-5" />}
            title="Our Vision"
          >
            Our goal is simple: make OOH advertising easier to find, easier to
            buy, easier to manage and easier to measure. VAAD+ brings both
            demand and supply together, creating a more efficient OOH ecosystem
            for everyone.
          </PurposeCard>
        </section>

        <section className="grid grid-cols-1 gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
          <h2 className="max-w-sm text-lg leading-snug font-semibold sm:text-2xl md:text-3xl">
            A result-driven agency, built with excellence
          </h2>
          <div className="grid grid-cols-1 gap-y-8 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 lg:gap-y-16">
            {capabilities.map((capability) => (
              <article key={capability.title}>
                <h3 className="border-l-2 border-primary pl-4 text-xs font-semibold sm:text-sm">
                  {capability.title}
                </h3>
                <p className="mt-5 pl-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {capability.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <p className="text-xs leading-relaxed font-normal text-muted-foreground italic">
          <span className="font-normal not-italic">Disclaimer:</span> VAAD+ does
          not own the OOH media assets listed on its marketplace. The media
          products available on VAAD+ are provided by independent third-party
          media owners and vendors. VAAD+ facilitates the discovery, connection,
          booking and management of these opportunities through its technology
          platform, subject to applicable terms and availability.
        </p>
      </main>
      <QuoteSection />
    </>
  )
}

function AboutFeature({
  image,
  imagePosition,
  children,
}: {
  image: StaticImageData
  imagePosition: "start" | "end"
  children: React.ReactNode
}) {
  return (
    <section className="grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-10 lg:gap-16">
      <div className={imagePosition === "start" ? "order-first" : "order-last"}>
        <div className="relative aspect-[5/3] overflow-hidden rounded-xl md:rounded-2xl">
          <Image
            src={image}
            alt="VAAD+ outdoor advertising in Lagos"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
      <div className={imagePosition === "start" ? "order-last" : "order-first"}>
        {children}
      </div>
    </section>
  )
}

function BillboardLink() {
  return (
    <Button
      nativeButton={false}
      className="mt-5"
      render={<Link href="/#billboards" />}
    >
      List your billboard
    </Button>
  )
}

function PurposeCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode
  title: string
  children: React.ReactNode
}) {
  return (
    <article className="rounded-lg border-l-2 border-primary bg-info/5 p-4 md:min-h-60">
      <span className="flex size-8 items-center justify-center rounded-md bg-info/15 text-primary">
        <span className="scale-75 sm:scale-100">{icon}</span>
      </span>
      <h2 className="mt-10 text-sm font-semibold sm:text-lg">{title}</h2>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
        {children}
      </p>
    </article>
  )
}
