"use client"

import type { PublicBoard } from "@vaad/billboards"
import { buttonVariants } from "@vaad/ui/components/button"
import { ShimmerImage } from "@vaad/ui/components/image"
import type { Route } from "next"
import Link from "next/link"

import { BillboardSection } from "./billboard-section"
import { SectionReveal } from "./section-reveal"

export function TransitSection({
  boards,
  title,
  description,
  viewAllHref,
}: {
  boards: PublicBoard[]
  title: string
  description: string
  viewAllHref?: Route
}) {
  const photos = boards.flatMap((board) =>
    board.photos?.[0] ? [{ board, src: board.photos[0] }] : []
  )
  const [first, second] = photos
  if (!first) return null

  return (
    <BillboardSection
      title={title}
      description={description}
      viewAllHref={viewAllHref}
    >
      <SectionReveal>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="relative flex min-h-60 items-center overflow-hidden rounded-xl bg-secondary md:min-h-64 xl:aspect-[1.6]">
            <ShimmerImage
              src={first.src}
              alt=""
              className="absolute inset-0 h-full w-full"
            />
            <div className="absolute inset-0 bg-black/55" />
            <div className="relative w-full max-w-sm p-5 text-white md:p-6 lg:p-8">
              <h3 className="text-xl leading-tight font-bold lg:text-2xl lg:leading-8">
                Put your brand in front of commuters every day.
              </h3>
              <p className="mt-3 text-sm leading-5 text-white/85">
                Seen by thousands of riders and pedestrians on every route.
              </p>
              <div className="mt-4">
                <Link
                  className={buttonVariants()}
                  href={"/outdoor-advertising"}
                >
                  Book now
                </Link>
              </div>
            </div>
          </div>
          {second && (
            <div className="relative min-h-48 overflow-hidden rounded-xl bg-secondary md:min-h-64 xl:aspect-[1.6]">
              <ShimmerImage
                src={second.src}
                alt={`${second.board.productType} transit advertising`}
                className="absolute inset-0 h-full w-full"
              />
            </div>
          )}
        </div>
      </SectionReveal>
    </BillboardSection>
  )
}
