import type { StaticImageData } from "next/image"

import { ContentHero } from "@/components/content-hero"

import type { ServiceQuote } from "../schemas/service-quote"
import { ServiceQuoteForm } from "./service-quote-form"

export type ServiceRequestPageProps = {
  title: string
  description: string
  mediaType?: ServiceQuote["mediaType"]
  heroImage?: StaticImageData
}

export function ServiceRequestPage({
  title,
  description,
  mediaType,
  heroImage,
}: ServiceRequestPageProps) {
  return (
    <main>
      <ContentHero title={title} description={description} image={heroImage} />
      <section className="mx-auto max-w-[1600px] px-4 py-8 md:px-12 md:py-12 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <ServiceQuoteForm defaultMediaType={mediaType} />
        </div>
      </section>
    </main>
  )
}
