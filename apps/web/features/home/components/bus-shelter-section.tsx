"use client"

import type { PublicBoard } from "@vaad/billboards"
import type { Route } from "next"

import { BillboardSection } from "./billboard-section"
import { BoardImageCard } from "./board-image-card"
import { SectionReveal } from "./section-reveal"

export function BusShelterSection({
  boards,
  viewAllHref,
}: {
  boards: PublicBoard[]
  viewAllHref?: Route
}) {
  const withPhotos = boards.filter((board) => board.photos?.[0]).slice(0, 2)
  if (!withPhotos.length) return null

  return (
    <BillboardSection
      title="Bus Shelter"
      description="Reach commuters up close with targeted placements in high-footfall waiting areas."
      viewAllHref={viewAllHref}
    >
      <SectionReveal>
        <div className="grid gap-4 md:grid-cols-[3fr_2fr]">
          {withPhotos.map((board) => (
            <BoardImageCard key={board._id} board={board} variant="shelter" />
          ))}
        </div>
      </SectionReveal>
    </BillboardSection>
  )
}
