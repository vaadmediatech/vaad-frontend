"use client"

import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { useState } from "react"
import type { DateRange } from "react-day-picker"

export type { DateRange } from "react-day-picker"

import { useIsMobile } from "../hooks/use-mobile"
import { Button } from "./button"
import { Calendar } from "./calendar"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"

export type DateRangePickerProps = {
  id?: string
  value?: DateRange
  onValueChange: (date: DateRange | undefined) => void
  placeholder?: string
  iconPosition?: "start" | "end"
}

/** A controlled date range picker composed from the shared calendar and popover. */
export function DateRangePicker({
  id,
  value,
  onValueChange,
  placeholder = "Pick a date range",
  iconPosition = "start",
}: DateRangePickerProps) {
  const isMobile = useIsMobile()
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState<DateRange>()

  return (
    <Popover
      open={open}
      onOpenChange={(nextOpen) => {
        setDraft(undefined)
        setOpen(nextOpen)
      }}
    >
      <PopoverTrigger
        render={
          <Button
            id={id}
            variant="outline"
            data-empty={!value?.from}
            className="w-full min-w-0 justify-start text-left font-normal data-[empty=true]:text-muted-foreground"
          />
        }
      >
        {iconPosition === "start" && <CalendarIcon aria-hidden="true" />}
        <span className="min-w-0 truncate">
          {value?.from
            ? value.to
              ? `${format(value.from, "LLL dd, y")} – ${format(value.to, "LLL dd, y")}`
              : format(value.from, "LLL dd, y")
            : placeholder}
        </span>
        {iconPosition === "end" && (
          <CalendarIcon aria-hidden="true" className="ml-auto shrink-0" />
        )}
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="max-h-(--available-height) w-auto max-w-[calc(100vw-2rem)] overflow-y-auto overscroll-contain p-0"
      >
        <Calendar
          mode="range"
          selected={draft ?? value}
          defaultMonth={value?.from}
          numberOfMonths={isMobile ? 1 : 2}
          className="[--cell-size:clamp(2.25rem,calc((100vw_-_4rem)/7),2.75rem)] md:[--cell-size:--spacing(8)]"
          onSelect={(range, day) => {
            // DayPicker can report a same-day range on the first click.
            // Keep that click local until the user chooses the second boundary.
            if (!draft?.from) {
              setDraft({ from: day })
              return
            }
            if (range?.from && range.to) {
              onValueChange(range)
              setOpen(false)
            }
          }}
        />
      </PopoverContent>
    </Popover>
  )
}
