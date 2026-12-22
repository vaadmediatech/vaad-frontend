"use client"

import type { PublicBoard } from "@vaad/billboards"
import { Skeleton } from "@vaad/ui/components/skeleton"

import { BoardCard } from "@/features/billboards/components/board-card"
import { useHomepageMediaBoards } from "@/features/billboards/hooks/queries/use-homepage-media-boards"
import { useLandingBoards } from "@/features/billboards/hooks/queries/use-landing-boards"
import type { HomepageMediaType } from "@/features/billboards/schemas/homepage-media"

import {
  billboardSections,
  homepageExploreMediaTypes,
} from "../data/billboard-sections"
import { getHomepageBoards } from "../lib/get-homepage-boards"
import {
  BillboardSection,
  BillboardSectionSkeleton,
  boardGridClassName,
  SectionError,
} from "./billboard-section"
import { BoardCollectionSection } from "./board-collection-section"
import { BoardImageCard } from "./board-image-card"
import { BusShelterSection } from "./bus-shelter-section"
import { LargeFormatBanner } from "./large-format-banner"
import { SectionReveal } from "./section-reveal"
import { TransitSection } from "./transit-section"

type MediaQuery = ReturnType<typeof useHomepageMediaBoards>[number]

export function BillboardSections() {
  const landing = useLandingBoards()
  const media = useHomepageMediaBoards(homepageExploreMediaTypes)
  const mediaByType = Object.fromEntries(
    media.map((item) => [item.mediaType, item])
  )
  const extra = Object.fromEntries(
    media.map(({ mediaType, query }) => [
      mediaType,
      query.data?.foundItems ?? [],
    ])
  )
  const boards = getHomepageBoards(landing.data, extra)

  return (
    <>
      {billboardSections.map(({ mediaType, title, description }) => {
        if (mediaType === "Transit Advertising") {
          return (
            <HomepageMediaSection
              key={mediaType}
              mediaType={mediaType}
              result={mediaByType[mediaType]}
              title={title}
              description={description}
            />
          )
        }
        if (landing.isPending || (landing.isError && !landing.data)) {
          return (
            <BillboardSection
              key={mediaType}
              title={title}
              description={description}
            >
              {landing.isPending ? (
                <BillboardSectionSkeleton />
              ) : (
                <SectionError onRetry={() => void landing.refetch()} />
              )}
            </BillboardSection>
          )
        }
        return (
          <BoardGridSection
            key={mediaType}
            title={title}
            description={description}
            boards={boards.groups[mediaType] ?? []}
          />
        )
      })}
      <HomepageMediaSection
        mediaType="Bus Shelter"
        result={mediaByType["Bus Shelter"]}
        title="Bus Shelter"
        description="Reach commuters up close with targeted placements in high-footfall waiting areas."
      />
      <BoardCollectionSection
        title="Hot Deals"
        description="Discover limited-time offers on top locations and get more value from your media spend."
        boards={boards.hotDeals}
      >
        {boards.hotDeals.slice(0, 3).map((board) => (
          <BoardImageCard key={board._id} board={board} variant="deal" />
        ))}
      </BoardCollectionSection>
      <LargeFormatBanner />
      <HomepageMediaSection
        mediaType="Retail Store Advertising"
        result={mediaByType["Retail Store Advertising"]}
        title="Retail Store Advertising"
        description="Connect with customers at the point of decision and influence purchasing behavior in real time."
      />
      <BoardCollectionSection
        title="Frequently Booked Boards"
        description="Explore the most in-demand locations trusted by brands for consistent performance."
        boards={boards.frequentlyBooked}
      >
        {boards.frequentlyBooked.slice(0, 3).map((board) => (
          <BoardCard key={board._id} board={board} />
        ))}
      </BoardCollectionSection>
    </>
  )
}

function BoardGridSection({
  title,
  description,
  boards,
}: {
  title: string
  description: string
  boards: PublicBoard[]
}) {
  if (!boards.length) return null
  return (
    <BillboardSection title={title} description={description}>
      <SectionReveal>
        <div className={boardGridClassName}>
          {boards.slice(0, 3).map((board) => (
            <BoardCard key={board._id} board={board} />
          ))}
        </div>
      </SectionReveal>
    </BillboardSection>
  )
}

function HomepageMediaSection({
  mediaType,
  result,
  title,
  description,
}: {
  mediaType: HomepageMediaType
  result?: MediaQuery
  title: string
  description: string
}) {
  if (!result) return null
  const { query, waitingForSession } = result
  if (waitingForSession || query.isPending) {
    return (
      <BillboardSection title={title} description={description}>
        {mediaType === "Transit Advertising" || mediaType === "Bus Shelter" ? (
          <MediaImageSkeleton shelter={mediaType === "Bus Shelter"} />
        ) : (
          <BillboardSectionSkeleton />
        )}
      </BillboardSection>
    )
  }
  if (query.isError && !query.data) {
    return (
      <BillboardSection title={title} description={description}>
        <SectionError onRetry={() => void query.refetch()} />
      </BillboardSection>
    )
  }
  const boards = query.data?.foundItems ?? []
  if (mediaType === "Transit Advertising")
    return (
      <TransitSection boards={boards} title={title} description={description} />
    )
  if (mediaType === "Bus Shelter") return <BusShelterSection boards={boards} />
  return (
    <BoardGridSection title={title} description={description} boards={boards} />
  )
}

function MediaImageSkeleton({ shelter }: { shelter: boolean }) {
  return (
    <div
      aria-label="Loading media"
      className={
        shelter
          ? "grid gap-4 md:grid-cols-[3fr_2fr]"
          : "grid gap-4 md:grid-cols-2"
      }
    >
      <div className="aspect-[1.6] overflow-hidden rounded-3xl">
        <Skeleton className="h-full w-full" />
      </div>
      <div className="aspect-[1.6] overflow-hidden rounded-3xl">
        <Skeleton className="h-full w-full" />
      </div>
    </div>
  )
}
