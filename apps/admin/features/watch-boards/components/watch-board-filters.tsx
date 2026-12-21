"use client"

import { Button } from "@vaad/ui/components/button"
import { DateRangePicker } from "@vaad/ui/components/date-range-picker"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@vaad/ui/components/select"
import { format } from "date-fns"
import { XIcon } from "lucide-react"

import { useWatchBoardFilters } from "../hooks/queries/use-watch-boards"
import {
  parseWatchDate,
  useWatchBoardFilterState,
} from "../hooks/use-watch-board-filters"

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
      <div className="flex w-40 items-center gap-1">
        <DateRangePicker
          placeholder="Date"
          iconPosition="end"
          value={{
            from: parseWatchDate(values.watchFrom),
            to: parseWatchDate(values.watchTo),
          }}
          onValueChange={(range) =>
            void setValues({
              watchFrom: range?.from ? format(range.from, "yyyy-MM-dd") : null,
              watchTo: range?.to ? format(range.to, "yyyy-MM-dd") : null,
              watchPage: 1,
            })
          }
        />
        {(values.watchFrom || values.watchTo) && (
          <Button
            variant="ghost"
            size="icon"
            aria-label="Clear date filter"
            onClick={() =>
              void setValues({ watchFrom: null, watchTo: null, watchPage: 1 })
            }
          >
            <XIcon />
          </Button>
        )}
      </div>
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
