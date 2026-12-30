"use client"

import type { ReactNode } from "react"

import {
  BillboardSectionSkeleton,
  boardGridClassName,
  SectionError,
} from "./billboard-section"
import { SectionReveal } from "./section-reveal"

export type BoardCollectionSectionProps = {
  title: string
  description: string
  boards: readonly unknown[]
  children: ReactNode
  isLoading?: boolean
  hasError?: boolean
  onRetry?: () => void
}

export function BoardCollectionSection({
  title,
  description,
  boards,
  children,
  isLoading = false,
  hasError = false,
  onRetry,
}: BoardCollectionSectionProps) {
  if (!boards.length && !isLoading && !hasError) return null

  return (
    <section className="mx-auto max-w-[1600px] px-4 py-8 md:px-12 md:py-10 lg:px-20 lg:py-16 xl:py-20">
      <header className="text-center">
        <h2 className="text-2xl font-semibold md:text-3xl">{title}</h2>
        <p className="mt-2 text-sm text-muted-foreground md:text-base">
          {description}
        </p>
      </header>
      <div className="mt-6">
        {isLoading ? (
          <BillboardSectionSkeleton />
        ) : hasError ? (
          onRetry ? (
            <SectionError onRetry={onRetry} />
          ) : null
        ) : (
          <SectionReveal>
            <div className={boardGridClassName}>{children}</div>
          </SectionReveal>
        )}
      </div>
    </section>
  )
}
