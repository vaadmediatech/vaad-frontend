import type { ReactNode } from "react"

import { ContentHero } from "@/components/content-hero"

export type MarketingPageProps = {
  title: string
  description: string
  children?: ReactNode
}

/** Shared shell for public marketing pages. */
export function MarketingPage({
  title,
  description,
  children,
}: MarketingPageProps) {
  return (
    <main className="">
      <ContentHero title={title} description={description} />
      {children && (
        <div className="mx-auto mt-10 max-w-[1600px] px-6 py-16 md:px-12 md:py-24 lg:px-20">
          {children}
        </div>
      )}
    </main>
  )
}
