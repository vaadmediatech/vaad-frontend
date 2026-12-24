"use client"

import { useQuery } from "@tanstack/react-query"
import type { ExploreBoardParams, PublicBoard } from "@vaad/billboards"
import { Button } from "@vaad/ui/components/button"
import { EmptyState } from "@vaad/ui/components/empty-state"
import { PaginationControls } from "@vaad/ui/components/pagination-controls"
import { SearchableSelect } from "@vaad/ui/components/searchable-select"
import { Grid2X2, List, X } from "lucide-react"
import Image from "next/image"

import emptyStateImage from "@/assets/images/empty-state.png"
import { HeroBackground } from "@/components/hero-background"
import { images } from "@/constants/images"
import { BillboardSearch } from "@/features/billboards/components/billboard-search"
import { BoardCard } from "@/features/billboards/components/board-card"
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
const audienceOptions = [
  "Mass Market Consumers",
  "Households",
  "Individuals",
  "Key Decision Makers",
]

export function ExplorePage() {
  const [params, setParams] = useExploreParams()
  const assets = useBoardAssets()
  const request: ExploreBoardParams = {
    ...(params.city ? { city: params.city } : {}),
    ...(params.state?.length ? { state: params.state } : {}),
    ...(params.landmark?.length ? { landmark: params.landmark } : {}),
    ...(params.price?.length ? { priceRanges: params.price } : {}),
    ...(params.availability?.length
      ? {
          availability: params.availability.filter(
            (v): v is "available" | "unavailable" =>
              v === "available" || v === "unavailable"
          ),
        }
      : {}),
    ...(params.media ? { mediaTypes: [params.media] } : {}),
    ...(params.product ? { productTypes: [params.product] } : {}),
    page: params.page,
    limit: 10,
  }
  const results = useQuery({
    queryKey: [...billboardKeys.exploreLists("guest"), request],
    queryFn: () => searchPublicBoards(request),
  })
  const found = results.data?.foundItems ?? []
  const selectedType = params.product || params.media || "Outdoor Advertising"
  const typeTitle = selectedType.endsWith("Billboard")
    ? `${selectedType}s`
    : selectedType
  const location = params.city
    ? `${params.city}, Nigeria`
    : params.state?.length
      ? `${params.state.join(", ")}, Nigeria`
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
      <HeroBackground image={images.hero}>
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
          onSubmit={(filters) =>
            void setParams({
              media: filters.mediaType || null,
              product: filters.productType || null,
              city: filters.city || null,
              page: 1,
            })
          }
        />
        <div className="mt-8 grid gap-8 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <aside className="space-y-3" aria-label="Filter billboards">
            <h2 className="text-sm font-semibold">Filter by</h2>
            <FilterPanel title="Pricing">
              {priceBands.map((band) => (
                <label
                  key={band.value}
                  className="flex items-center gap-2 py-1.5 text-xs"
                >
                  <input
                    type="checkbox"
                    checked={params.price?.includes(band.value) ?? false}
                    onChange={(e) =>
                      update({
                        price: e.target.checked
                          ? [...(params.price ?? []), band.value]
                          : (params.price ?? []).filter(
                              (v) => v !== band.value
                            ),
                      })
                    }
                  />
                  {band.label}
                </label>
              ))}
            </FilterPanel>
            <FilterPanel title="Landmark">
              <SearchableSelect
                value={params.landmark?.[0] ?? ""}
                options={(assets.data?.landmarks ?? []).map((value) => ({
                  value,
                  label: value,
                }))}
                placeholder="Search landmark"
                searchPlaceholder="Search landmark"
                onChange={(value) => {
                  if (!value) return
                  const selected = params.landmark ?? []
                  update({
                    landmark: selected.includes(value)
                      ? selected.filter((item) => item !== value)
                      : [...selected, value],
                  })
                }}
                loading={assets.isPending}
                error={assets.isError ? "Could not load landmarks." : undefined}
                onRetry={() => void assets.refetch()}
              />
            </FilterPanel>
            <FilterPanel title="Major Markets">
              <SearchableSelect
                value={params.state?.[0] ?? ""}
                options={Object.keys(assets.data?.statesAndCites ?? {}).map(
                  (value) => ({ value, label: value })
                )}
                placeholder="Major markets"
                searchPlaceholder="Search states"
                onChange={(value) => {
                  if (!value) return
                  const selected = params.state ?? []
                  update({
                    state: selected.includes(value)
                      ? selected.filter((item) => item !== value)
                      : [...selected, value],
                    city: null,
                  })
                }}
                loading={assets.isPending}
                error={assets.isError ? "Could not load markets." : undefined}
                onRetry={() => void assets.refetch()}
              />
              {params.state?.[0] && (
                <SearchableSelect
                  value={params.city ?? ""}
                  options={(
                    assets.data?.statesAndCites[params.state[0]] ?? []
                  ).map((value) => ({ value, label: value }))}
                  placeholder="Select city"
                  searchPlaceholder="Search cities"
                  onChange={(city) => update({ city: city || null })}
                />
              )}
            </FilterPanel>
            <FilterPanel title="Availability">
              {(
                [
                  { label: "Available Now", value: "available" },
                  { label: "Unavailable", value: "unavailable" },
                ] as const
              ).map((item) => (
                <label
                  key={item.value}
                  className="flex items-center gap-2 py-1.5 text-xs"
                >
                  <input
                    type="checkbox"
                    checked={params.availability?.includes(item.value) ?? false}
                    onChange={(e) =>
                      update({
                        availability: e.target.checked
                          ? [...(params.availability ?? []), item.value]
                          : (params.availability ?? []).filter(
                              (v) => v !== item.value
                            ),
                      })
                    }
                  />
                  {item.label}
                </label>
              ))}
            </FilterPanel>
            <FilterPanel title="Target Audience">
              <input
                aria-label="Target audience filter is not available yet"
                placeholder="Target audience"
                disabled
                className="h-9 w-full rounded-md border bg-muted/20 px-3 text-xs text-muted-foreground"
              />
              <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                {audienceOptions.map((audience) => (
                  <li key={audience} className="px-1 py-1">
                    {audience}
                  </li>
                ))}
              </ul>
            </FilterPanel>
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
              {(params.availability ?? []).map((value) => (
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
              {(params.price ?? []).map((value) => (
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
              {(params.landmark ?? []).map((value) => (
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
              {(params.state ?? []).map((value) => (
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
            {results.isPending ? (
              <div className="py-20 text-center text-sm text-muted-foreground">
                Loading billboards…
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
                      ? "grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
                      : "space-y-3"
                  }
                >
                  {found.map((board) => (
                    <BoardCard
                      key={board._id}
                      board={board as PublicBoard}
                      variant={params.view === "grid" ? "grid" : "list"}
                    />
                  ))}
                </div>
                <PaginationControls
                  className="mt-6"
                  page={params.page}
                  pageSize={10}
                  total={results.data?.count ?? 0}
                  onPageChange={(page) => void setParams({ page })}
                  onPageSizeChange={() => undefined}
                />
                <SimilarResults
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

function FilterPanel({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="rounded-md border bg-background">
      <h3 className="border-b bg-muted/40 px-3 py-2 text-sm font-semibold">
        {title}
      </h3>
      <div className="p-3">{children}</div>
    </section>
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
      className="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs"
    >
      <span className="sr-only">Remove </span>
      {label}
      <X aria-hidden="true" className="size-3" />
    </button>
  )
}

function SimilarResults({
  boards,
  media,
  product,
}: {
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
      ...billboardKeys.exploreLists("guest"),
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
