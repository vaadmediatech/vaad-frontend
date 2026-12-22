"use client"

import type { ReactNode } from "react"

import { boardGridClassName } from "./billboard-section"
import { SectionReveal } from "./section-reveal"

export type BoardCollectionSectionProps = {
  title: string
  description: string
  boards: readonly unknown[]
  children: ReactNode
}

export function BoardCollectionSection({
  title,
  description,
  boards,
  children,
}: BoardCollectionSectionProps) {
  if (!boards.length) return null

  return (
    <section className="mx-auto max-w-[1600px] px-6 py-8 md:px-12 md:py-10 lg:px-20 lg:py-16 xl:py-20">
      <header className="text-center">
        <h2 className="text-2xl font-semibold md:text-3xl">{title}</h2>
        <p className="mt-2 text-sm text-muted-foreground md:text-base">
          {description}
        </p>
      </header>
      <SectionReveal>
        <div className={`mt-6 ${boardGridClassName}`}>{children}</div>
      </SectionReveal>
    </section>
  )
}
