import { createPageMetadata } from "@vaad/seo"
import Link from "next/link"

import { ContentHero } from "@/components/content-hero"
import { OfficeLocationMap } from "@/components/office-location-map"
import { FaqAccordion } from "@/features/legal/components/faq-accordion"
import { getFaqs } from "@/features/legal/services/api"
import { PortableContent } from "@/sanity/components/portable-content"

export const metadata = createPageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Find answers about VAAD+ advertising, billboard bookings, payments, and partnerships.",
  path: "/faqs",
})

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
