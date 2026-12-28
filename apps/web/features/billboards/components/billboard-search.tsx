"use client"

import { Button } from "@vaad/ui/components/button"
import {
  GroupedSelect,
  GroupedSelectGroup,
  GroupedSelectList,
  GroupedSelectSearch,
} from "@vaad/ui/components/grouped-select"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { SearchableSelect } from "@vaad/ui/components/searchable-select"
import { useRouter } from "next/navigation"
import { useState } from "react"

import { icons } from "@/constants/icons"

import { useBoardAssets } from "../hooks/queries/use-board-assets"

export type BillboardFilters = {
  mediaType: string
  productType: string
  city: string
}

const emptyFilters: BillboardFilters = {
  mediaType: "",
  productType: "",
  city: "",
}

export function BillboardSearch({
  initialFilters = emptyFilters,
  onSubmit,
  requireMediaType = false,
}: {
  initialFilters?: BillboardFilters
  requireMediaType?: boolean
  onSubmit?: (filters: BillboardFilters) => void | Promise<unknown>
}) {
  const router = useRouter()
  const assets = useBoardAssets()
  const [filters, setFilters] = useState(initialFilters)
  const [searching, setSearching] = useState(false)

  const options = assets.data
  const mediaTypes = Object.keys(options?.mediaAndProductsTypes ?? {})
  const products = options?.mediaAndProductsTypes[filters.mediaType] ?? []
  const states = options?.statesAndCites ?? {}

  async function submit() {
    setSearching(true)
    if (onSubmit) {
      try {
        await onSubmit(filters)
      } finally {
        setSearching(false)
      }
      return
    }
    const query = new URLSearchParams()
    if (filters.mediaType) query.set("media", filters.mediaType)
    if (filters.productType) query.set("product", filters.productType)
    if (filters.city) query.set("city", filters.city)
    router.push(`/explore?${query.toString()}`)
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        void submit()
      }}
      className="grid min-w-0 gap-3 rounded-lg bg-background p-4 text-foreground shadow-sm sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_7.5rem] lg:items-end"
    >
      <div className="grid min-w-0 gap-1.5">
        <label htmlFor="billboard-media" className="text-sm font-medium">
          Media Type
        </label>
        <SearchableSelect
          id="billboard-media"
          value={filters.mediaType}
          options={mediaTypes.map((value) => ({ value, label: value }))}
          placeholder="Select media type"
          loading={assets.isPending}
          error={assets.isError ? "Unable to load options." : undefined}
          onRetry={() => void assets.refetch()}
          onChange={(mediaType) =>
            setFilters({ ...filters, mediaType, productType: "" })
          }
        />
      </div>
      <div className="grid min-w-0 gap-1.5">
        <label htmlFor="billboard-product" className="text-sm font-medium">
          Product Type
        </label>
        <SearchableSelect
          id="billboard-product"
          value={filters.productType}
          options={products.map((value) => ({ value, label: value }))}
          disabled={!filters.mediaType}
          placeholder={
            filters.mediaType
              ? "Select product type"
              : "Select a media type first"
          }
          emptyText="No products found for this media type."
          onChange={(productType) => setFilters({ ...filters, productType })}
        />
      </div>
      <div className="grid min-w-0 gap-1.5">
        <label htmlFor="billboard-location" className="text-sm font-medium">
          Location
        </label>
        <CitySelect
          states={states}
          value={filters.city}
          onChange={(city) => setFilters({ ...filters, city })}
        />
      </div>
      <LoadingButton
        type="submit"
        className="w-full sm:self-end"
        disabled={
          assets.isPending ||
          assets.isError ||
          (requireMediaType && !filters.mediaType)
        }
        pending={searching}
        loadingText="Searching…"
      >
        Search
      </LoadingButton>
    </form>
  )
}

function CitySelect({
  states,
  value,
  onChange,
}: {
  states: Record<string, string[]>
  value: string
  onChange: (city: string) => void
}) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState("")
  const [expanded, setExpanded] = useState<string | null>(null)
  const term = search.trim().toLowerCase()
  const groups = Object.entries(states)
    .map(([state, cities]) => ({
      state,
      cities: cities.filter(
        (city) =>
          state.toLowerCase().includes(term) ||
          city.toLowerCase().includes(term)
      ),
    }))
    .filter((group) => group.cities.length > 0)

  return (
    <GroupedSelect
      id="billboard-location"
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (!next) setSearch("")
      }}
      valueLabel={
        <span className="flex items-center gap-2 font-normal">
          <icons.MapPin className="size-4" />
          {value || "Select location"}
        </span>
      }
    >
      <GroupedSelectSearch
        value={search}
        onValueChange={setSearch}
        placeholder="Search city or state"
      />
      <GroupedSelectList>
        {groups.map(({ state, cities }) => (
          <GroupedSelectGroup
            key={state}
            label={state}
            open={!!term || expanded === state}
            onOpenChange={(next) => setExpanded(next ? state : null)}
          >
            {cities.map((city) => (
              <Button
                key={city}
                type="button"
                variant={value === city ? "secondary" : "ghost"}
                className="w-full justify-start"
                aria-pressed={value === city}
                onClick={() => {
                  onChange(city)
                  setOpen(false)
                  setSearch("")
                }}
              >
                {city}
              </Button>
            ))}
          </GroupedSelectGroup>
        ))}
        {groups.length === 0 && (
          <p className="p-2 text-sm text-muted-foreground">
            No locations found.
          </p>
        )}
      </GroupedSelectList>
    </GroupedSelect>
  )
}
