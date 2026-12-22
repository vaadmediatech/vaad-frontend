import { Button } from "@vaad/ui/components/button"
import Image from "next/image"
import Link from "next/link"

import { images } from "@/constants/images"

export function LargeFormatBanner() {
  return (
    <section className="mx-auto max-w-[1600px] px-6 py-8 md:px-12 md:py-10 lg:px-20 lg:py-16 xl:py-20">
      <div className="relative flex min-h-52 items-center overflow-hidden rounded-3xl bg-primary md:min-h-72 md:rounded-4xl lg:min-h-80">
        <Image
          src={images.quoteBackground}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-top"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-brand-900/70" />
        <div className="relative flex flex-col items-start gap-4 p-6 text-primary-foreground md:p-16">
          <h2 className="text-2xl font-semibold md:text-3xl">
            Large Format Print
          </h2>
          <p className="max-w-md text-sm">
            We bring your campaign to life on every surface, from production and
            mounting handled end to end.
          </p>
          <Button
            variant="secondary"
            nativeButton={false}
            render={<Link href="/quote" />}
          >
            Get a Quick Quote
          </Button>
        </div>
      </div>
    </section>
  )
}
