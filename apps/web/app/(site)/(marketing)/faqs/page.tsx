import type { Metadata } from "next"
import Link from "next/link"

import { OfficeLocationMap } from "@/components/office-location-map"
import { ContentHero } from "@/features/content/components/content-hero"
import { PortableContent } from "@/features/content/components/portable-content"
import { FaqAccordion } from "@/features/legal/components/faq-accordion"
import { getFaqs } from "@/features/legal/services/api"

export const metadata: Metadata = { title: "Frequently Asked Questions" }

export default async function Page() {
  const faqs = await getFaqs()
  return (
    <>
      <ContentHero
        title="Frequently Asked Questions"
        description="Get answers to our most common questions."
      />
      <main className="mx-auto max-w-[1600px] space-y-4 px-6 py-12 md:px-12 lg:px-20">
        {faqs.length ? (
          <FaqAccordion
            items={faqs.map((faq) => ({
              id: faq._id,
              question: faq.question || "",
              answer: <PortableContent value={faq.answer} variant="answer" />,
            }))}
          />
        ) : (
          <p className="text-muted-foreground">
            No questions have been published yet.
          </p>
        )}
        <div className="pt-8">
          <OfficeLocationMap />
        </div>
        <p className="pt-6 text-muted-foreground">
          Still need help?{" "}
          <Link href="/contact" className="text-primary underline">
            Contact us
          </Link>
        </p>
      </main>
    </>
  )
}
