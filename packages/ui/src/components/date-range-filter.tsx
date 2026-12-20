"use client"

import { format, isValid, parseISO } from "date-fns"
import { CalendarIcon, ChevronDownIcon } from "lucide-react"
import { useState } from "react"
import type { DateRange } from "react-day-picker"

import { useIsMobile } from "../hooks/use-mobile"
import { Button } from "./button"
import { Calendar } from "./calendar"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"

export type DateRangeFilterValue = {
  range: "all" | "last7days" | "last30days" | "custom"
  from: string
  to: string
}

export type DateRangeFilterProps = {
  id?: string
  value: DateRangeFilterValue
  onChange: (value: DateRangeFilterValue) => void
  className?: string
  customOnly?: boolean
}

const presets = [
  ["all", "All dates"],
  ["last7days", "Last 7 days"],
  ["last30days", "Last 30 days"],
] as const

function readDate(value: string) {
  const date = parseISO(value)
  return isValid(date) ? date : undefined
}

/** Keeps presets and custom dates in one field. All dates clears the filter. */
export function DateRangeFilter({
  id,
  value,
  onChange,
  className,
  customOnly = false,
}: DateRangeFilterProps) {
  const [open, setOpen] = useState(false)
  const [calendar, setCalendar] = useState(false)
  const [draft, setDraft] = useState<DateRange>()
  const mobile = useIsMobile()
  const from = value.from ? readDate(value.from) : undefined
  const to = value.to ? readDate(value.to) : undefined
  const label =
    value.range === "custom"
      ? from
        ? to
          ? `${format(from, "MMM dd, y")} – ${format(to, "MMM dd, y")}`
          : format(from, "MMM dd, y")
        : "Custom dates"
      : (presets.find(([key]) => key === value.range)?.[1] ?? "All dates")

  function changeOpen(next: boolean) {
    setOpen(next)
    if (next && customOnly) setCalendar(true)
    if (!next) {
      setCalendar(false)
      setDraft(undefined)
    }
  }

  return (
    <Popover open={open} onOpenChange={changeOpen}>
      <PopoverTrigger
        render={
          <Button
            id={id}
            type="button"
            variant="outline"
            className={className}
          />
        }
      >
        <CalendarIcon aria-hidden="true" />
        <span className="min-w-0 truncate">{label}</span>
        <ChevronDownIcon aria-hidden="true" className="ml-auto" />
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className={
          calendar
            ? "w-auto max-w-[calc(100vw-2rem)] p-0"
            : "w-(--anchor-width) min-w-40 p-1"
        }
      >
        {calendar ? (
          <div>
            {customOnly ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  onChange({ range: "all", from: "", to: "" })
                  changeOpen(false)
                }}
              >
                Clear date range
              </Button>
            ) : (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setCalendar(false)
                  setDraft(undefined)
                }}
              >
                Back to dates
              </Button>
            )}
            <Calendar
              mode="range"
              selected={draft ?? { from, to }}
              defaultMonth={from}
              numberOfMonths={mobile ? 1 : 2}
              className="[--cell-size:clamp(2.25rem,calc((100vw_-_4rem)/7),2.75rem)] md:[--cell-size:--spacing(8)]"
              onSelect={(range, day) => {
                if (!draft?.from) {
                  setDraft({ from: day })
                  return
                }
                if (range?.from && range.to) {
                  onChange({
                    range: "custom",
                    from: format(range.from, "yyyy-MM-dd"),
                    to: format(range.to, "yyyy-MM-dd"),
                  })
                  changeOpen(false)
                }
              }}
            />
          </div>
        ) : (
          <div className="flex flex-col">
            {presets.map(([range, text]) => (
              <Button
                key={range}
                type="button"
                variant="ghost"
                className="justify-start"
                onClick={() => {
                  onChange({ range, from: "", to: "" })
                  changeOpen(false)
                }}
              >
                {text}
              </Button>
            ))}
            <Button
              type="button"
              variant="ghost"
              className="justify-start"
              onClick={() => setCalendar(true)}
            >
              Custom dates
            </Button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  )
}
