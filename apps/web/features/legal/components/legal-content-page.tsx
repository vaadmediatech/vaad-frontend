import { notFound } from "next/navigation"

import { ContentHero } from "@/features/content/components/content-hero"
import { PortableContent } from "@/features/content/components/portable-content"

import { getLegalPage } from "../services/api"

export async function LegalContentPage({ slug }: { slug: string }) {
  const page = await getLegalPage(slug)
  if (!page?.title) notFound()

  return (
    <>
      <ContentHero
        title={page.title}
        description={
          page.effectiveDate
            ? `Effective ${page.effectiveDate}`
            : "Learn about VAAD+ policies and terms."
        }
      />
      <main className="mx-auto max-w-5xl px-6 py-12 md:px-12">
        <article className="rounded-2xl bg-background p-6 shadow-md md:p-10 lg:p-12">
          <h1 className="mb-5 text-xl font-semibold text-foreground uppercase md:text-2xl">
            {page.title}
          </h1>
          <PortableContent value={page.body} variant="legal" />
        </article>
      </main>
    </>
  )
}
