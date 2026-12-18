"use client"

import { Button } from "@vaad/ui/components/button"
import { Calendar } from "@vaad/ui/components/calendar"
import { FormField } from "@vaad/ui/components/form-field"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@vaad/ui/components/popover"
import { addDays, format, startOfDay } from "date-fns"
import { CalendarIcon, ChevronDownIcon } from "lucide-react"
import { useState } from "react"
import { useFormContext, useWatch } from "react-hook-form"

import type { CreateBoardValues } from "../../schemas/create-board"

export function BoardAvailabilityField() {
  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext<CreateBoardValues>()
  const [open, setOpen] = useState(false)
  const [showCalendar, setShowCalendar] = useState(false)
  const availability = useWatch({ control, name: "availability" })
  const date = useWatch({ control, name: "availableDate" })

  function changeOpen(next: boolean) {
    setOpen(next)
    if (!next) setShowCalendar(false)
  }

  function selectNow() {
    setValue("availability", "NOW", { shouldDirty: true, shouldValidate: true })
    setValue("availableDate", undefined, {
      shouldDirty: true,
      shouldValidate: true,
    })
    changeOpen(false)
  }

  function selectDate(next: Date | undefined) {
    if (!next) return
    setValue("availableDate", next, { shouldDirty: true, shouldValidate: true })
    setValue("availability", "LATER", {
      shouldDirty: true,
      shouldValidate: true,
    })
    changeOpen(false)
  }

  return (
    <FormField label="Availability" error={errors.availableDate?.message}>
      {(id) => (
        <Popover open={open} onOpenChange={changeOpen}>
          <PopoverTrigger
            render={
              <Button
                id={id}
                type="button"
                variant="outline"
                className="w-full justify-between"
              />
            }
          >
            {availability === "LATER" && date
              ? format(date, "PPP")
              : "Available now"}
            <ChevronDownIcon />
          </PopoverTrigger>
          <PopoverContent
            align="start"
            className={showCalendar ? "w-auto" : "w-(--anchor-width)"}
          >
            {showCalendar ? (
              <div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowCalendar(false)}
                >
                  Back to availability
                </Button>
                <Calendar
                  mode="single"
                  defaultMonth={date}
                  selected={date}
                  disabled={{ before: addDays(startOfDay(new Date()), 1) }}
                  onSelect={selectDate}
                />
              </div>
            ) : (
              <div className="flex flex-col">
                <Button
                  type="button"
                  variant="ghost"
                  className="justify-start"
                  onClick={selectNow}
                >
                  Available now
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  className="justify-between"
                  onClick={() => setShowCalendar(true)}
                >
                  Available later <CalendarIcon />
                </Button>
              </div>
            )}
          </PopoverContent>
        </Popover>
      )}
    </FormField>
  )
}
