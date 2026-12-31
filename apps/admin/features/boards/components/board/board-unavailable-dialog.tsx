"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { BoardAvailableDatePicker } from "@vaad/board-management/components/board-available-date-picker"
import { Button } from "@vaad/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@vaad/ui/components/dialog"
import { FormField } from "@vaad/ui/components/form-field"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { startOfTomorrow } from "date-fns"
import { Controller, useForm } from "react-hook-form"
import { z } from "zod"

const schema = z.object({
  date: z
    .date({ error: "Select an available date." })
    .min(startOfTomorrow(), "Select a future date."),
})

type Values = z.infer<typeof schema>

export function BoardUnavailableDialog({
  open,
  onOpenChange,
  onSave,
  pending,
  initialDate,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (date: Date) => void
  pending: boolean
  initialDate?: Date
}) {
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { date: initialDate },
  })

  function changeOpen(next: boolean) {
    if (pending) return
    if (!next) form.reset({ date: initialDate })
    onOpenChange(next)
  }

  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogContent variant="form" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Select available date</DialogTitle>
        </DialogHeader>
        <form
          className="grid gap-5"
          onSubmit={form.handleSubmit(({ date }) => onSave(date))}
        >
          <Controller
            control={form.control}
            name="date"
            render={({ field, fieldState }) => (
              <FormField
                label="Select available date"
                error={fieldState.error?.message}
              >
                {() => (
                  <BoardAvailableDatePicker
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              </FormField>
            )}
          />
          <DialogFooter className="mt-2">
            <Button
              type="button"
              variant="outline"
              disabled={pending}
              onClick={() => changeOpen(false)}
            >
              Cancel
            </Button>
            <LoadingButton type="submit" pending={pending}>
              Save
            </LoadingButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
