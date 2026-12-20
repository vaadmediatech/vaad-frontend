"use client"

import { Button } from "@vaad/ui/components/button"
import { DateRangeFilter } from "@vaad/ui/components/date-range-filter"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@vaad/ui/components/select"

import { useWatchBoardFilters } from "../hooks/queries/use-watch-boards"
import { useWatchBoardFilterState } from "../hooks/use-watch-board-filters"

export function WatchBoardFilters() {
  const { values, setValues } = useWatchBoardFilterState()
  const options = useWatchBoardFilters()
  const board = options.data?.billboards.find(
    (item) => item.billboardId === values.watchBoard
  )
  const location = options.data?.locations.find(
    (item) =>
      item.state === values.watchState &&
      (item.city ?? null) === values.watchCity
  )
  const locationValue = (state: string, city: string | null) =>
    JSON.stringify([state, city])

  return (
    <>
      <Select
        value={values.watchBoard ?? "all"}
        disabled={options.isPending}
        onValueChange={(value) =>
          void setValues({
            watchBoard: value === "all" ? null : value,
            watchPage: 1,
          })
        }
      >
        <SelectTrigger aria-label="Filter by billboard">
          <SelectValue>{board?.name ?? "Billboard"}</SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All billboards</SelectItem>
          {options.data?.billboards.map((item) => (
            <SelectItem key={item.billboardId} value={item.billboardId}>
              {item.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select
        value={
          values.watchState
            ? locationValue(values.watchState, values.watchCity)
            : "all"
        }
        disabled={options.isPending}
        onValueChange={(value) => {
          if (value === "all") {
            void setValues({ watchState: null, watchCity: null, watchPage: 1 })
            return
          }
          const selected = options.data?.locations.find(
            (item) => locationValue(item.state, item.city) === value
          )
          if (selected) {
            void setValues({
              watchState: selected.state,
              watchCity: selected.city,
              watchPage: 1,
            })
          }
        }}
      >
        <SelectTrigger aria-label="Filter by location">
          <SelectValue>{location?.label ?? "Location"}</SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All locations</SelectItem>
          {options.data?.locations.map((item) => (
            <SelectItem
              key={locationValue(item.state, item.city)}
              value={locationValue(item.state, item.city)}
            >
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <DateRangeFilter
        customOnly
        value={{
          range: values.watchFrom || values.watchTo ? "custom" : "all",
          from: values.watchFrom ?? "",
          to: values.watchTo ?? "",
        }}
        onChange={(date) =>
          void setValues({
            watchFrom: date.from || null,
            watchTo: date.to || null,
            watchPage: 1,
          })
        }
      />
      {options.isError && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => void options.refetch()}
        >
          Retry filters
        </Button>
      )}
    </>
  )
}
