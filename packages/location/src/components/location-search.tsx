"use client"

import { useQuery } from "@tanstack/react-query"
import { locationQueries } from "@vaad/location/client/location-queries"
import { LocationAttribution } from "@vaad/location/components/location-attribution"
import type {
  LocationSearchProvider,
  LocationValue,
} from "@vaad/location/schemas"
import { Button } from "@vaad/ui/components/button"
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@vaad/ui/components/combobox"
import { useDebouncedSearch } from "@vaad/ui/hooks/use-debounced-search"
import { MapPinIcon } from "lucide-react"
import { useId, useState } from "react"

export type LocationSearchProps = {
  provider: LocationSearchProvider
  initialAddress?: string
  onQueryChange?: (text: string) => void
  value: LocationValue | null
  onChange: (value: LocationValue | null) => void
  id?: string
  name?: string
  onBlur?: () => void
  disabled?: boolean
  "aria-invalid"?: boolean
  "aria-describedby"?: string
  placeholder?: string
}

export function LocationSearch({
  provider,
  initialAddress,
  onQueryChange,
  value,
  onChange,
  id,
  name,
  onBlur,
  disabled,
  placeholder = "Search for an address or landmark",
  ...aria
}: LocationSearchProps) {
  const [draft, setDraft] = useState<{
    text: string
    value: LocationValue | null
  } | null>(null)
  const query =
    draft?.value === value
      ? draft.text
      : (value?.address ?? initialAddress ?? "")
  const [open, setOpen] = useState(false)
  const statusId = useId()
  const helperId = useId()
  const text = query.trim()
  const debouncedQuery = useDebouncedSearch(text, 350)
  const enabled =
    open && !disabled && text.length >= 3 && text !== value?.address
  const lookup = useQuery({
    ...locationQueries.search(provider, debouncedQuery),
    enabled: enabled && text === debouncedQuery,
  })
  const results = enabled && text === debouncedQuery ? (lookup.data ?? []) : []
  const status = !enabled
    ? "idle"
    : text !== debouncedQuery || lookup.isPending
      ? "loading"
      : lookup.isError
        ? "error"
        : "success"

  return (
    <div className="space-y-2">
      <Combobox
        items={results}
        value={value}
        inputValue={query}
        open={open}
        onOpenChange={(next) => {
          setOpen(next)
          if (!next && value) setDraft(null)
        }}
        filter={null}
        modal={false}
        itemToStringLabel={(item: LocationValue) => item.address}
        isItemEqualToValue={(a: LocationValue, b: LocationValue) =>
          a.id === b.id && a.provider === b.provider
        }
        onInputValueChange={(text, details) => {
          if (
            details.reason !== "input-change" &&
            details.reason !== "input-clear"
          )
            return
          setDraft({ text, value: text === value?.address ? value : null })
          onQueryChange?.(text)
          if (value && text !== value.address) onChange(null)
        }}
        onValueChange={(selected) => {
          onChange(selected)
          if (selected) setDraft(null)
        }}
        disabled={disabled}
      >
        <ComboboxInput
          id={id}
          name={name}
          onBlur={onBlur}
          placeholder={placeholder}
          showTrigger={false}
          showClear
          aria-label={id ? undefined : "Location"}
          aria-invalid={aria["aria-invalid"]}
          aria-describedby={[
            aria["aria-describedby"],
            open ? statusId : helperId,
          ]
            .filter(Boolean)
            .join(" ")}
        />
        <ComboboxContent>
          <div
            id={statusId}
            role="status"
            className="px-3 py-2 text-xs text-muted-foreground"
          >
            {status === "loading" ? (
              "Searching locations…"
            ) : status === "error" ? (
              <>
                Location search is unavailable.{" "}
                <Button
                  type="button"
                  variant="link"
                  size="xs"
                  onClick={() => void lookup.refetch()}
                >
                  Try again
                </Button>
              </>
            ) : status === "success" && !results.length ? (
              "No locations found. Try a nearby road or landmark."
            ) : !value ? (
              "Type at least 3 characters, then select a location."
            ) : (
              "Location selected."
            )}
          </div>

          <ComboboxList>
            {(item: LocationValue) => (
              <ComboboxItem key={`${item.provider}:${item.id}`} value={item}>
                <MapPinIcon aria-hidden="true" />
                <span>{item.address}</span>
              </ComboboxItem>
            )}
          </ComboboxList>
          <div className="border-t px-3 py-2">
            <LocationAttribution items={provider.attribution} />
          </div>
        </ComboboxContent>
      </Combobox>
      {!value && (
        <p id={helperId} className="text-xs text-muted-foreground">
          {value ? null : "Type at least 3 characters, then select a location."}
        </p>
      )}
    </div>
  )
}
