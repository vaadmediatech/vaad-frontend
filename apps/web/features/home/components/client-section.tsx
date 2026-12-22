import { Marquee } from "@vaad/ui/components/marquee"
import Image from "next/image"

import { images } from "@/constants/images"

import { SectionReveal } from "./section-reveal"

const clients = [
  { image: images.clientLogos.logo1, name: "Lubis School" },
  { image: images.clientLogos.logo2, name: "Good Mama" },
  { image: images.clientLogos.logo3, name: "Kiln" },
  { image: images.clientLogos.logo4, name: "Supreme" },
  { image: images.clientLogos.logo5, name: "Urban Shelter" },
  { image: images.clientLogos.logo6, name: "Nestlé Milo" },
  { image: images.clientLogos.logo7, name: "Topcafé" },
  { image: images.clientLogos.logo8, name: "Bruhm" },
]

export function ClientSection() {
  return (
    <section className="mx-auto max-w-[1600px] overflow-hidden px-6 pt-10 md:px-12 md:pt-12 lg:px-20 lg:pt-16 xl:pt-20">
      <SectionReveal>
        <div className="text-center">
          <h2 className="text-2xl font-semibold md:text-3xl">
            They trust us, you too can!
          </h2>
          <p className="mt-2 text-sm text-muted-foreground md:text-base">
            Trusted by top brands in finance, FMCG, fashion, and telecom.
          </p>
        </div>
        <Marquee
          repeat={2}
          pauseOnHover
          className="mt-6 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] [--duration:65s] [--gap:2rem] md:mt-8 md:[--gap:3rem] xl:[--gap:4rem]"
        >
          {clients.map(({ image, name }) => (
            <div
              key={name}
              className="flex h-24 w-24 shrink-0 items-center justify-center md:h-28 md:w-28"
            >
              <Image
                src={image}
                alt={name}
                className="h-full w-full object-contain"
              />
            </div>
          ))}
        </Marquee>
      </SectionReveal>
    </section>
  )
}
