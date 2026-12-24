"use client"

import { Button } from "@vaad/ui/components/button"
import { Calendar } from "@vaad/ui/components/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@vaad/ui/components/popover"
import { CalendarIcon } from "lucide-react"
import { useState } from "react"

export function StartDatePicker({
  value,
  onChange,
}: {
  value?: Date
  onChange: (date: Date) => void
}) {
  const [open, setOpen] = useState(false)
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="outline"
            className="w-full justify-start"
          />
        }
      >
        <CalendarIcon />
        {value
          ? new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(value)
          : "Select start date"}
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto">
        <Calendar
          mode="single"
          defaultMonth={value}
          selected={value}
          disabled={{ before: today }}
          onSelect={(date) => {
            if (!date) return
            onChange(date)
            setOpen(false)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}
