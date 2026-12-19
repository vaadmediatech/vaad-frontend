"use client"

import { Button } from "@vaad/ui/components/button"
import { Calendar } from "@vaad/ui/components/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@vaad/ui/components/popover"
import { addDays, format, startOfDay } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { useState } from "react"

export function BoardAvailableDateCalendar({
  value,
  onChange,
}: {
  value?: Date
  onChange: (date: Date) => void
}) {
  return (
    <Calendar
      mode="single"
      defaultMonth={value}
      selected={value}
      disabled={{ before: addDays(startOfDay(new Date()), 1) }}
      onSelect={(date) => date && onChange(date)}
    />
  )
}

export function BoardAvailableDatePicker({
  value,
  onChange,
}: {
  value?: Date
  onChange: (date: Date) => void
}) {
  const [open, setOpen] = useState(false)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="outline"
            className="w-full justify-between"
          />
        }
      >
        {value ? format(value, "PPP") : "From"}
        <CalendarIcon />
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto">
        <BoardAvailableDateCalendar
          value={value}
          onChange={(date) => {
            onChange(date)
            setOpen(false)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}
