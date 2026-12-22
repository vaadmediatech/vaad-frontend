"use client"

import { Button } from "@vaad/ui/components/button"
import { SectionError } from "@vaad/ui/components/section-error"
import type { Route } from "next"
import Link from "next/link"
import type { ReactNode } from "react"

import { BoardCardSkeleton } from "@/features/billboards/components/board-card"

export const boardGridClassName = "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"

export type BillboardSectionProps = {
  title: string
  subtitle?: string
  description?: string
  viewAllHref?: Route
  children: ReactNode
}

export function BillboardSection({
  title,
  subtitle,
  description,
  viewAllHref,
  children,
}: BillboardSectionProps) {
  return (
    <section className="mx-auto max-w-[1600px] px-6 py-8 md:px-12 md:py-10 lg:px-20 lg:py-16 xl:py-20">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold md:text-3xl">{title}</h2>
          {subtitle && <p className="mt-1 text-sm font-medium">{subtitle}</p>}
          {description && (
            <p className="mt-2 text-sm text-muted-foreground md:text-base">
              {description}
            </p>
          )}
        </div>
        {viewAllHref ? (
          <Button
            nativeButton={false}
            variant="link"
            render={<Link href={viewAllHref} />}
          >
            View all
          </Button>
        ) : null}
      </div>
      <div className="mt-6">{children}</div>
    </section>
  )
}

export function BillboardSectionSkeleton() {
  return (
    <div className={boardGridClassName} aria-label="Loading billboards">
      {Array.from({ length: 3 }, (_, index) => (
        <BoardCardSkeleton key={index} />
      ))}
    </div>
  )
}

export { SectionError }
