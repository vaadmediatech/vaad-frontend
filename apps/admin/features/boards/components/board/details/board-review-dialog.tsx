"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@vaad/ui/components/button"
import { Checkbox } from "@vaad/ui/components/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@vaad/ui/components/dialog"
import { FieldError } from "@vaad/ui/components/field"
import { FormField } from "@vaad/ui/components/form-field"
import { ScrollIndicator } from "@vaad/ui/components/scroll-indicator"
import { Textarea } from "@vaad/ui/components/textarea"
import { useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { z } from "zod"

import type { Board } from "@/features/boards/types"

import { BoardDetailsAssets } from "./board-details-assets"
import { BoardDetailsInformation } from "./board-details-information"

const reviewSchema = z
  .object({
    action: z.enum(["approve", "request_changes", "cancel"]).nullable(),
    note: z.string(),
  })
  .superRefine((values, context) => {
    if (!values.action)
      context.addIssue({
        code: "custom",
        path: ["action"],
        message: "Select a review action.",
      })
  })

type ReviewValues = z.infer<typeof reviewSchema>

const reviewActions = [
  { value: "approve", label: "Approve & publish" },
  { value: "request_changes", label: "Request changes" },
  { value: "cancel", label: "Cancel board request" },
] as const

export function BoardReviewDialog({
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
        <BoardReviewForm board={board} onClose={() => onOpenChange(false)} />
      )}
    </Dialog>
  )
}

function BoardReviewForm({
  board,
  onClose,
}: {
  board: Board
  onClose: () => void
}) {
  const [submissionUnavailable, setSubmissionUnavailable] = useState(false)
  const form = useForm<ReviewValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: { action: null, note: "" },
  })

  return (
    <DialogContent variant="form" size="large">
      <div className="border-b pb-4">
        <DialogHeader>
          <DialogTitle>Review Details</DialogTitle>
          <DialogDescription className="sr-only">
            Review the board and select an action.
          </DialogDescription>
        </DialogHeader>
      </div>
      <form
        className="space-y-4"
        onSubmit={form.handleSubmit(() => setSubmissionUnavailable(true))}
      >
        <ScrollIndicator label="Review details" className="max-h-[70dvh]">
          <div className="space-y-4">
            <BoardDetailsAssets
              photos={board.photos ?? []}
              name={board.productType}
            />
            <BoardDetailsInformation board={board} title="Billboard Summary" />
            <Controller
              control={form.control}
              name="action"
              render={({ field, fieldState }) => (
                <div
                  className="space-y-2"
                  role="group"
                  aria-label="Review action"
                >
                  {reviewActions.map(({ value, label }) => (
                    <label
                      key={value}
                      className="flex cursor-pointer items-center gap-3 rounded-lg border border-(--color-divider) p-3 text-sm"
                    >
                      <Checkbox
                        checked={field.value === value}
                        onCheckedChange={(checked) =>
                          field.onChange(checked ? value : null)
                        }
                      />
                      {label}
                    </label>
                  ))}
                  {fieldState.error && (
                    <FieldError>{fieldState.error.message}</FieldError>
                  )}
                </div>
              )}
            />
            <div className="rounded-lg border border-(--color-divider) p-4">
              <Controller
                control={form.control}
                name="note"
                render={({ field }) => (
                  <FormField label="Note">
                    {(id) => (
                      <Textarea
                        id={id}
                        {...field}
                        placeholder="Leave a message"
                      />
                    )}
                  </FormField>
                )}
              />
            </div>
            {submissionUnavailable && (
              <FieldError>
                Review submission is awaiting backend integration.
              </FieldError>
            )}
          </div>
        </ScrollIndicator>
        <div className="flex justify-end gap-2 border-t pt-4">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">Done</Button>
        </div>
      </form>
    </DialogContent>
  )
}
