import { Button } from "@vaad/ui/components/button"
import Image from "next/image"
import Link from "next/link"

import { images } from "@/constants/images"

export function QuoteSection() {
  return (
    <section className="bg-surface-100">
      <div className="mx-auto max-w-[1600px] px-6 py-12 md:px-12 md:py-24 lg:px-20">
        <div className="md:rounded-5xl relative isolate overflow-hidden rounded-4xl bg-primary">
          <Image
            src={images.quotePattern}
            alt=""
            fill
            sizes="100vw"
            className="-z-20 object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-primary/85"
          />
          <div className="grid items-center gap-6 px-6 py-4 md:grid-cols-2 md:gap-10 md:px-10 md:py-6 lg:px-14 lg:py-8">
            <div className="text-primary-foreground">
              <h2 className="max-w-sm text-2xl leading-snug font-semibold md:text-3xl">
                Ready to put your brand out there?
              </h2>
              <Button
                nativeButton={false}
                variant="secondary"
                className="mt-6"
                render={<Link href="/quote" />}
              >
                Get a Quick Quote
              </Button>
            </div>
            <Image
              src={images.quote}
              alt="Outdoor billboard advertising"
              className="h-auto w-full"
              sizes="(min-width: 768px) 40vw, 90vw"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
