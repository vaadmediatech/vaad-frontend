"use client"

import { Button } from "@vaad/ui/components/button"
import { Calendar } from "@vaad/ui/components/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@vaad/ui/components/popover"
import { format, parseISO } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { useState } from "react"

import { lagosToday } from "../schemas/expense"

export function ExpenseDateField({
  id,
  value,
  onChange,
  invalid,
}: {
  id: string
  value: string
  onChange: (value: string) => void
  invalid: boolean
}) {
  const [open, setOpen] = useState(false)
  const date = value ? parseISO(value) : undefined
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            id={id}
            type="button"
            variant="outline"
            className="w-full justify-between"
            aria-invalid={invalid}
          />
        }
      >
        {date ? (
          format(date, "dd MMM yyyy")
        ) : (
          <span className="text-muted-foreground">Transaction date</span>
        )}
        <CalendarIcon aria-hidden="true" />
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto">
        <Calendar
          mode="single"
          selected={date}
          defaultMonth={date}
          disabled={{ after: parseISO(lagosToday()) }}
          onSelect={(next) => {
            if (next) {
              onChange(format(next, "yyyy-MM-dd"))
              setOpen(false)
            }
          }}
        />
      </PopoverContent>
    </Popover>
  )
}
