"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { BoardAvailableDatePicker } from "@vaad/board-management/components/board-available-date-picker"
import { Button } from "@vaad/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@vaad/ui/components/dialog"
import { FormField } from "@vaad/ui/components/form-field"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { RadioGroup, RadioGroupItem } from "@vaad/ui/components/radio-group"
import { startOfTomorrow } from "date-fns"
import { Controller, useForm, useWatch } from "react-hook-form"
import { z } from "zod"

import { useUpdateBoardStatus } from "@/features/boards/hooks/mutations/use-update-board-status"
import type { Board, BoardStatus } from "@/features/boards/types"

const statusOptions = [
  {
    value: "available",
    label: "Available",
    description: "Open for booking now.",
  },
  {
    value: "reserved",
    label: "Reserved",
    description: "Hold the board for a booking.",
  },
  {
    value: "live",
    label: "Live",
    description: "A campaign is running on this board.",
  },
  {
    value: "unavailable",
    label: "Unavailable",
    description: "Close for booking until a selected date.",
  },
] as const

const schema = z
  .object({
    status: z.enum(["available", "reserved", "live", "unavailable"]),
    date: z.date().optional(),
  })
  .superRefine(({ status, date }, context) => {
    if (status === "unavailable" && (!date || date < startOfTomorrow())) {
      context.addIssue({
        code: "custom",
        path: ["date"],
        message: "Select a future available date.",
      })
    }
  })

type Values = z.infer<typeof schema>

export function BoardStatusDialog({
  board,
  open,
  onOpenChange,
}: {
  board: Board
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {open && (
        <BoardStatusForm board={board} onClose={() => onOpenChange(false)} />
      )}
    </Dialog>
  )
}

function BoardStatusForm({
  board,
  onClose,
}: {
  board: Board
  onClose: () => void
}) {
  const mutation = useUpdateBoardStatus(board._id)
  const current = board.status.toLowerCase()
  const initialDate = board.availableDate
    ? new Date(board.availableDate)
    : undefined
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      status:
        statusOptions.find((option) => option.value === current)?.value ??
        "available",
      date:
        initialDate && !Number.isNaN(initialDate.getTime())
          ? initialDate
          : undefined,
    },
  })
  const status = useWatch({ control: form.control, name: "status" })
  const date = useWatch({ control: form.control, name: "date" })
  const unchanged =
    status === current &&
    (status !== "unavailable" || date?.getTime() === initialDate?.getTime())

  function submit(values: Values) {
    const update =
      values.status === "available"
        ? { availability: "NOW" as const }
        : values.status === "unavailable" && values.date
          ? {
              availability: "LATER" as const,
              availableDate: values.date.toISOString(),
            }
          : {
              status: values.status as Exclude<
                BoardStatus,
                "available" | "unavailable"
              >,
            }
    mutation.mutate(update, { onSuccess: onClose })
  }

  return (
    <DialogContent variant="form">
      <DialogHeader>
        <DialogTitle>Update board status</DialogTitle>
        <DialogDescription>
          Choose the availability for {board.productType}.
        </DialogDescription>
      </DialogHeader>
      <form className="grid gap-5" onSubmit={form.handleSubmit(submit)}>
        <Controller
          control={form.control}
          name="status"
          render={({ field }) => (
            <RadioGroup
              aria-label="Board status"
              value={field.value}
              onValueChange={field.onChange}
              disabled={mutation.isPending}
            >
              {statusOptions.map((option) => (
                <label
                  key={option.value}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 ${status === option.value ? "border-primary bg-primary/5" : "border-(--color-divider)"}`}
                >
                  <RadioGroupItem value={option.value} />
                  <span className="grid gap-0.5">
                    <span className="text-sm font-medium">{option.label}</span>
                    <span className="text-xs text-muted-foreground">
                      {option.description}
                    </span>
                  </span>
                </label>
              ))}
            </RadioGroup>
          )}
        />
        {status === "unavailable" && (
          <Controller
            control={form.control}
            name="date"
            render={({ field, fieldState }) => (
              <FormField
                label="Available again on"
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
        )}
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            disabled={mutation.isPending}
            onClick={onClose}
          >
            Cancel
          </Button>
          <LoadingButton
            type="submit"
            pending={mutation.isPending}
            disabled={unchanged}
          >
            Save status
          </LoadingButton>
        </DialogFooter>
      </form>
    </DialogContent>
  )
}
