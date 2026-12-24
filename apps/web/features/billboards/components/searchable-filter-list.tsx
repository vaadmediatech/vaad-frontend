"use client"

import { Checkbox } from "@vaad/ui/components/checkbox"
import { Loading } from "@vaad/ui/components/loading"
import { SearchInput } from "@vaad/ui/components/search-input"
import { useState } from "react"

export type SearchableFilterOption = {
  value: string
  label: string
}

export type SearchableFilterListProps = {
  label: string
  options: SearchableFilterOption[]
  selected: string | null
  onSelect: (value: string | null) => void
  placeholder: string
  loading?: boolean
  disabled?: boolean
  emptyMessage?: string
}

/** A compact, searchable checkbox list for long explore filter options. */
export function SearchableFilterList({
  label,
  options,
  selected,
  onSelect,
  placeholder,
  loading = false,
  disabled = false,
  emptyMessage = "No options found.",
}: SearchableFilterListProps) {
  const [search, setSearch] = useState("")
  const normalizedSearch = search.trim().toLocaleLowerCase()
  const filtered = normalizedSearch
    ? options.filter((option) =>
        option.label.toLocaleLowerCase().includes(normalizedSearch)
      )
    : options

  return (
    <div className={disabled ? "opacity-50" : undefined}>
      <SearchInput
        groupClassName="h-9 sm:w-full"
        aria-label={label}
        value={search}
        onValueChange={setSearch}
        placeholder={placeholder}
        disabled={disabled}
      />
      <div
        className="mt-2 max-h-48 overflow-y-auto overscroll-contain pr-1"
        aria-label={`${label} options`}
      >
        {loading ? (
          <Loading label="   Loading options…" className="mx-auto my-4" />
        ) : filtered.length ? (
          <ul className="space-y-0.5">
            {filtered.map((option) => (
              <li key={option.value}>
                <label className="flex min-h-8 cursor-pointer items-center gap-2 rounded px-1.5 py-1 text-xs hover:bg-muted/60">
                  <Checkbox
                    checked={selected === option.value}
                    disabled={disabled}
                    onCheckedChange={(checked) =>
                      onSelect(checked === true ? option.value : null)
                    }
                  />
                  <span>{option.label}</span>
                </label>
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-1 py-2 text-xs text-muted-foreground">
            {emptyMessage}
          </p>
        )}
      </div>
    </div>
  )
}
