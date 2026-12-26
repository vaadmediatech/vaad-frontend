import { ContentHero } from "@/components/content-hero"

import { ArconVettingForm } from "./arcon-vetting-form"

export function ArconVettingPage({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <main>
      <ContentHero title={title} description={description} />
      <section className="mx-auto max-w-[1600px] px-6 py-8 md:px-12 md:py-12 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <ArconVettingForm />
        </div>
      </section>
    </main>
  )
}
