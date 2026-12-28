"use client"

import { useQueries } from "@tanstack/react-query"
import { useSession } from "@vaad/auth/client"
import type { ExploreBoardParams } from "@vaad/billboards"

import { HeroBackground } from "@/components/hero-background"
import { videos } from "@/constants/videos"
import {
  BoardCard,
  BoardCardSkeleton,
} from "@/features/billboards/components/board-card"
import { billboardKeys } from "@/features/billboards/constants/queries"
import { getExploreBoardsHref } from "@/features/billboards/lib/explore-href"
import { searchPublicBoards } from "@/features/billboards/services/actions/search-public-boards"
import {
  BillboardSection,
  boardGridClassName,
  SectionError,
} from "@/features/home/components/billboard-section"
import type { MarketplaceSectionConfig } from "@/features/home/data/marketplace-sections"

export type MarketplacePageProps = {
  title: string
  description: string
  sections: readonly MarketplaceSectionConfig[]
}

/** Shows category previews and links each category to its filtered inventory. */
export function MarketplacePage({
  title,
  description,
  sections,
}: MarketplacePageProps) {
  const { data: session, status } = useSession()
  const userId = status === "authenticated" ? session.user.id : "guest"
  const results = useQueries({
    queries: sections.map((section) => {
      const params: ExploreBoardParams = {
        mediaTypes: [section.mediaType],
        ...(section.productType ? { productTypes: [section.productType] } : {}),
        page: 1,
        limit: 4,
      }

      return {
        queryKey: [
          ...billboardKeys.exploreLists(userId),
          "marketplace",
          params,
        ],
        queryFn: () => searchPublicBoards(params),
        enabled: status !== "loading",
        staleTime: 30 * 60 * 1000,
      }
    }),
  })

  return (
    <>
      <HeroBackground video={videos.hero} priority>
        <HeroBackground.Container className="min-h-48 justify-center md:min-h-64">
          <p className="mb-3 text-xs text-white/80">Home / Advertising</p>
          <HeroBackground.Title>{title}</HeroBackground.Title>
          <HeroBackground.Description>{description}</HeroBackground.Description>
        </HeroBackground.Container>
      </HeroBackground>
      <main>
        {sections.map((section, index) => {
          const query = results[index]!
          const boards = query.data?.foundItems ?? []
          const viewAllHref =
            (query.data?.count ?? 0) > 3
              ? getExploreBoardsHref(section)
              : undefined

          if (!query.isPending && !query.isError && boards.length === 0)
            return null

          return (
            <BillboardSection
              key={`${section.mediaType}:${section.productType ?? "all"}`}
              title={section.title}
              viewAllHref={viewAllHref}
            >
              {query.isPending ? (
                <div
                  className={boardGridClassName}
                  aria-label="Loading billboards"
                >
                  {Array.from({ length: 3 }, (_, cardIndex) => (
                    <BoardCardSkeleton key={cardIndex} />
                  ))}
                </div>
              ) : query.isError && !query.data ? (
                <SectionError onRetry={() => void query.refetch()} />
              ) : (
                <div className={boardGridClassName}>
                  {boards.slice(0, 3).map((board) => (
                    <BoardCard key={board._id} board={board} />
                  ))}
                </div>
              )}
            </BillboardSection>
          )
        })}
      </main>
    </>
  )
}
