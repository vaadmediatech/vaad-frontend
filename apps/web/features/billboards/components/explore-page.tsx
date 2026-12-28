"use client"

import { useQuery } from "@tanstack/react-query"
import { useSession } from "@vaad/auth/client"
import type { ExploreBoardParams, PublicBoard } from "@vaad/billboards"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@vaad/ui/components/accordion"
import { Button } from "@vaad/ui/components/button"
import { Checkbox } from "@vaad/ui/components/checkbox"
import { EmptyState } from "@vaad/ui/components/empty-state"
import { PaginationControls } from "@vaad/ui/components/pagination-controls"
import { ScrollArea } from "@vaad/ui/components/scroll-area"
import { Grid2X2, List, X } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

import emptyStateImage from "@/assets/images/empty-state.png"
import { HeroBackground } from "@/components/hero-background"
import { videos } from "@/constants/videos"
import { BillboardSearch } from "@/features/billboards/components/billboard-search"
import {
  BoardCard,
  BoardCardSkeleton,
} from "@/features/billboards/components/board-card"
import {
  ExploreBoardActions,
  ExploreBoardListCard,
  ExploreBoardListCardSkeleton,
} from "@/features/billboards/components/explore-board-list-card"
import { SearchableFilterList } from "@/features/billboards/components/searchable-filter-list"
import { billboardKeys } from "@/features/billboards/constants/queries"
import { useBoardAssets } from "@/features/billboards/hooks/queries/use-board-assets"
import { useExploreParams } from "@/features/billboards/hooks/use-explore-params"
import { searchPublicBoards } from "@/features/billboards/services/actions/search-public-boards"

const priceBands = [
  { label: "₦0 – ₦200,000", value: "0-200000" },
  { label: "₦200,000 – ₦500,000", value: "200000-500000" },
  { label: "₦500,000 – ₦1,000,000", value: "500000-1000000" },
  { label: "₦1,000,000 – ₦2,000,000", value: "1000000-2000000" },
  { label: "₦2,000,000 – ₦5,000,000", value: "2000000-5000000" },
]
const filterGroups = ["price", "landmark", "markets", "availability"]

export function ExplorePage() {
  const { data: session, status } = useSession()
  const userId = session?.user.id ?? "guest"
  const [params, setParams] = useExploreParams()
  const [filtersVisible, setFiltersVisible] = useState(false)
  const [openFilters, setOpenFilters] = useState<string[]>(filterGroups)
  const assets = useBoardAssets()
  const request: ExploreBoardParams = {
    ...(params.city ? { city: params.city } : {}),
    ...(params.state?.[0] ? { state: [params.state[0]] } : {}),
    ...(params.landmark?.[0] ? { landmark: [params.landmark[0]] } : {}),
    ...(params.price?.[0] ? { priceRanges: [params.price[0]] } : {}),
    ...(params.availability?.[0]
      ? {
          availability: params.availability
            .slice(0, 1)
            .filter(
              (v): v is "available" | "unavailable" =>
                v === "available" || v === "unavailable"
            ),
        }
      : {}),
    ...(params.media ? { mediaTypes: [params.media] } : {}),
    ...(params.product ? { productTypes: [params.product] } : {}),
    page: params.page,
    limit: params.pageSize,
  }
  const results = useQuery({
    queryKey: [...billboardKeys.exploreLists(userId), request],
    queryFn: () => searchPublicBoards(request),
    enabled: status !== "loading",
  })
  const found = results.data?.foundItems ?? []
  const selectedType = params.product || params.media || "Outdoor Advertising"
  const typeTitle = selectedType.endsWith("Billboard")
    ? `${selectedType}s`
    : selectedType
  const location = params.city
    ? `${params.city}, Nigeria`
    : params.state?.[0]
      ? `${params.state[0]}, Nigeria`
      : "Nigeria"
  const title = `${typeTitle} in ${location}`

  function update(next: Partial<typeof params>) {
    void setParams({ ...next, page: 1 })
  }

  function clearAll() {
    void setParams({
      media: null,
      product: null,
      city: null,
      state: null,
      landmark: null,
      price: null,
      availability: null,
      page: 1,
    })
  }

  return (
    <>
      <HeroBackground video={videos.hero}>
        <HeroBackground.Container className="min-h-48 justify-center md:min-h-64">
          <p className="mb-3 text-xs text-white/80">
            Home / Advertise / {params.media || "Billboards"} /{" "}
            {params.city || "Nigeria"}
          </p>
          <HeroBackground.Title>{title}</HeroBackground.Title>
          <HeroBackground.Description>
            Find the best {params.media?.toLowerCase() || "outdoor advertising"}{" "}
            spaces for your campaign.
          </HeroBackground.Description>
        </HeroBackground.Container>
      </HeroBackground>
      <main className="mx-auto max-w-[1600px] px-5 py-8 md:px-10 lg:px-16">
        <BillboardSearch
          key={`${params.media ?? ""}:${params.product ?? ""}:${params.city ?? ""}`}
          initialFilters={{
            mediaType: params.media ?? "",
            productType: params.product ?? "",
            city: params.city ?? "",
          }}
          requireMediaType
          onSubmit={(filters) =>
            setParams({
              media: filters.mediaType || null,
              product: filters.productType || null,
              city: filters.city || null,
              page: 1,
            })
          }
        />
        <div className="mt-8 grid min-w-0 grid-cols-1 items-start gap-5 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-8 lg:gap-x-5">
          <aside
            className="min-w-0 space-y-4 lg:sticky lg:top-24 lg:flex lg:h-[calc(100vh-7rem)] lg:flex-col lg:space-y-2"
            aria-label="Filter billboards"
          >
            <h2 className="hidden shrink-0 text-sm font-semibold lg:block">
              Filter by
            </h2>
            <Button
              variant="outline"
              className="w-full lg:hidden"
              aria-expanded={filtersVisible}
              aria-controls="explore-options"
              onClick={() => setFiltersVisible(!filtersVisible)}
            >
              {filtersVisible ? "Hide filters" : "Filter by"}
            </Button>
            <ScrollArea
              id="explore-options"
              className={`${filtersVisible ? "block" : "hidden"} min-h-0 lg:block lg:flex-1`}
            >
              <div className="[&>*]:gap-1.5 lg:[&>*]:gap-1">
                <Accordion
                  multiple
                  value={openFilters}
                  onValueChange={(value) => setOpenFilters(value)}
                >
                  <AccordionItem value="price" variant="filter">
                    <AccordionTrigger variant="filter">
                      Pricing
                    </AccordionTrigger>
                    <AccordionContent variant="filter">
                      {priceBands.map((band) => (
                        <FilterCheckbox
                          key={band.value}
                          label={band.label}
                          checked={params.price?.[0] === band.value}
                          onChange={(checked) =>
                            update({
                              price: checked ? [band.value] : null,
                            })
                          }
                        />
                      ))}
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="landmark" variant="filter">
                    <AccordionTrigger variant="filter">
                      Landmark
                    </AccordionTrigger>
                    <AccordionContent variant="filter">
                      <SearchableFilterList
                        label="Landmark"
                        placeholder="Search landmark"
                        options={(assets.data?.landmarks ?? []).map(
                          (value) => ({
                            value,
                            label: value,
                          })
                        )}
                        selected={params.landmark?.[0] ?? null}
                        loading={assets.isPending}
                        onSelect={(value) =>
                          update({
                            landmark: value ? [value] : null,
                          })
                        }
                      />
                      {assets.isError && (
                        <FilterError onRetry={() => void assets.refetch()} />
                      )}
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="markets" variant="filter">
                    <AccordionTrigger variant="filter">
                      Major Markets
                    </AccordionTrigger>
                    <AccordionContent variant="filter">
                      <SearchableFilterList
                        label="Major markets"
                        placeholder="Major markets"
                        options={Object.keys(
                          assets.data?.statesAndCites ?? {}
                        ).map((value) => ({ value, label: value }))}
                        selected={params.state?.[0] ?? null}
                        loading={assets.isPending}
                        onSelect={(value) =>
                          update({
                            state: value ? [value] : null,
                            city: null,
                          })
                        }
                      />
                      {assets.isError && (
                        <FilterError onRetry={() => void assets.refetch()} />
                      )}
                      {params.state?.[0] && (
                        <div className="mt-3 border-t pt-2">
                          <SearchableFilterList
                            label={`Cities in ${params.state[0]}`}
                            placeholder="Search cities"
                            options={(
                              assets.data?.statesAndCites[params.state[0]] ?? []
                            ).map((value) => ({ value, label: value }))}
                            selected={params.city ?? null}
                            onSelect={(value) => update({ city: value })}
                          />
                        </div>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="availability" variant="filter">
                    <AccordionTrigger variant="filter">
                      Availability
                    </AccordionTrigger>
                    <AccordionContent variant="filter">
                      {(
                        [
                          { label: "Available Now", value: "available" },
                          { label: "Unavailable", value: "unavailable" },
                        ] as const
                      ).map((item) => (
                        <FilterCheckbox
                          key={item.value}
                          label={item.label}
                          checked={params.availability?.[0] === item.value}
                          onChange={(checked) =>
                            update({
                              availability: checked ? [item.value] : null,
                            })
                          }
                        />
                      ))}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </ScrollArea>
          </aside>

          <section className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-semibold">
                {params.media || "Billboards"} · {results.data?.count ?? 0}{" "}
                search results found
              </h2>
              <div
                className="flex rounded-md border p-1"
                role="group"
                aria-label="Results layout"
              >
                <Button
                  size="icon-sm"
                  variant={params.view === "list" ? "secondary" : "ghost"}
                  aria-label="List view"
                  aria-pressed={params.view === "list"}
                  onClick={() => void setParams({ view: "list" })}
                >
                  <List />
                </Button>
                <Button
                  size="icon-sm"
                  variant={params.view === "grid" ? "secondary" : "ghost"}
                  aria-label="Grid view"
                  aria-pressed={params.view === "grid"}
                  onClick={() => void setParams({ view: "grid" })}
                >
                  <Grid2X2 />
                </Button>
              </div>
            </div>
            <div className="my-3 flex flex-wrap gap-2">
              {params.media && (
                <FilterChip
                  label={params.media}
                  onRemove={() => update({ media: null, product: null })}
                />
              )}
              {params.product && (
                <FilterChip
                  label={params.product}
                  onRemove={() => update({ product: null })}
                />
              )}
              {(params.availability ?? []).slice(0, 1).map((value) => (
                <FilterChip
                  key={value}
                  label={
                    value === "available" ? "Available now" : "Unavailable"
                  }
                  onRemove={() =>
                    update({
                      availability:
                        params.availability?.filter((v) => v !== value) ?? null,
                    })
                  }
                />
              ))}
              {(params.price ?? []).slice(0, 1).map((value) => (
                <FilterChip
                  key={value}
                  label={
                    priceBands.find((band) => band.value === value)?.label ??
                    value
                  }
                  onRemove={() =>
                    update({
                      price: params.price?.filter((v) => v !== value) ?? null,
                    })
                  }
                />
              ))}
              {(params.landmark ?? []).slice(0, 1).map((value) => (
                <FilterChip
                  key={value}
                  label={value}
                  onRemove={() =>
                    update({
                      landmark:
                        params.landmark?.filter((v) => v !== value) ?? null,
                    })
                  }
                />
              ))}
              {(params.state ?? []).slice(0, 1).map((value) => (
                <FilterChip
                  key={value}
                  label={value}
                  onRemove={() =>
                    update({
                      state: params.state?.filter((v) => v !== value) ?? null,
                    })
                  }
                />
              ))}
              {params.city && (
                <FilterChip
                  label={params.city}
                  onRemove={() => update({ city: null })}
                />
              )}
            </div>
            {results.isPending || results.isFetching ? (
              <div
                aria-label="Loading billboards"
                aria-busy="true"
                className={
                  params.view === "grid"
                    ? "grid auto-rows-max content-start gap-4 sm:grid-cols-2 xl:grid-cols-3"
                    : "space-y-6"
                }
              >
                {Array.from({ length: 6 }, (_, index) =>
                  params.view === "grid" ? (
                    <BoardCardSkeleton key={index} />
                  ) : (
                    <ExploreBoardListCardSkeleton key={index} />
                  )
                )}
              </div>
            ) : results.isError ? (
              <EmptyState
                title="We couldn’t load billboards"
                description="Please check your connection and try again."
                actions={
                  <Button onClick={() => void results.refetch()}>Retry</Button>
                }
              />
            ) : found.length === 0 ? (
              <EmptyState
                title="Hmm... nothing here yet."
                description="We couldn’t find any results for your selection. Clear filters to see more billboards."
                media={
                  <Image src={emptyStateImage} alt="" width={102} height={80} />
                }
                actions={<Button onClick={clearAll}>Clear filters</Button>}
              />
            ) : (
              <>
                <div
                  className={
                    params.view === "grid"
                      ? "grid auto-rows-max content-start gap-4 sm:grid-cols-2 xl:grid-cols-3"
                      : "space-y-6"
                  }
                >
                  {found.map((board) =>
                    params.view === "grid" ? (
                      <BoardCard
                        key={board._id}
                        board={board as PublicBoard}
                        action={
                          <ExploreBoardActions board={board as PublicBoard} />
                        }
                      />
                    ) : (
                      <ExploreBoardListCard
                        key={board._id}
                        board={board as PublicBoard}
                      />
                    )
                  )}
                </div>
                <PaginationControls
                  className="mt-6"
                  page={params.page}
                  pageSize={params.pageSize}
                  total={results.data?.count ?? 0}
                  onPageChange={(page) => void setParams({ page })}
                  onPageSizeChange={(pageSize) => update({ pageSize })}
                />
                <SimilarResults
                  userId={userId}
                  boards={found}
                  media={params.media}
                  product={params.product}
                />
              </>
            )}
          </section>
        </div>
      </main>
    </>
  )
}

function FilterCheckbox({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}) {
  return (
    <label className="flex min-h-8 cursor-pointer items-center gap-2 py-1 text-xs">
      <Checkbox
        checked={checked}
        onCheckedChange={(value) => onChange(value === true)}
      />
      <span>{label}</span>
    </label>
  )
}

function FilterError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="mt-2 rounded-md bg-destructive/5 px-2 py-2 text-xs text-muted-foreground">
      Could not load options.{" "}
      <button className="font-medium text-primary" onClick={onRetry}>
        Try again
      </button>
    </div>
  )
}

function FilterChip({
  label,
  onRemove,
}: {
  label: string
  onRemove: () => void
}) {
  return (
    <button
      type="button"
      onClick={onRemove}
      className="inline-flex items-center gap-1 rounded-full border border-primary px-2.5 py-1 text-xs"
    >
      <span className="sr-only">Remove </span>
      {label}
      <X aria-hidden="true" className="size-3" />
    </button>
  )
}

function SimilarResults({
  userId,
  boards,
  media,
  product,
}: {
  userId: string
  boards: PublicBoard[]
  media: string | null
  product: string | null
}) {
  const params: ExploreBoardParams = {
    ...(media ? { mediaTypes: [media] } : {}),
    ...(product ? { productTypes: [product] } : {}),
    page: 1,
    limit: 10,
  }
  const related = useQuery({
    queryKey: [
      ...billboardKeys.exploreLists(userId),
      "similar",
      params,
      boards.map((board) => board._id),
    ],
    queryFn: async () => {
      const firstPage = await searchPublicBoards(params)
      const excluded = new Set(boards.map((board) => board._id))
      let candidates = firstPage.foundItems.filter(
        (board) => !excluded.has(board._id)
      )
      if (candidates.length < 3 && firstPage.totalPages > 1) {
        const secondPage = await searchPublicBoards({ ...params, page: 2 })
        candidates = [
          ...candidates,
          ...secondPage.foundItems.filter((board) => !excluded.has(board._id)),
        ]
      }
      return { ...firstPage, foundItems: candidates }
    },
    enabled: Boolean(media || product),
  })
  const ids = new Set(boards.map((board) => board._id))
  const items =
    related.data?.foundItems
      .filter((board) => !ids.has(board._id))
      .slice(0, 3) ?? []
  if (!items.length) return null
  return (
    <section className="mt-12">
      <h2 className="text-lg font-semibold">Similar media you might like</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((board) => (
          <BoardCard key={board._id} board={board} />
        ))}
      </div>
    </section>
  )
}
