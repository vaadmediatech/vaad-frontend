"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { BoardDetailsAssets } from "@vaad/board-management/components/board-details-assets"
import { BoardDetailsInformation } from "@vaad/board-management/components/board-details-information"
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
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { ScrollIndicator } from "@vaad/ui/components/scroll-indicator"
import { Textarea } from "@vaad/ui/components/textarea"
import { Controller, useForm } from "react-hook-form"

import { useReviewBoard } from "@/features/boards/hooks/mutations/use-review-board"
import {
  type ReviewBoardFormValues,
  type ReviewBoardInput,
  reviewBoardSchema,
} from "@/features/boards/schemas/review-board"
import type { Board } from "@/features/boards/types"

const reviewActions = [
  { value: "APPROVE", label: "Approve & publish" },
  { value: "REQUEST_CHANGES", label: "Request changes" },
  { value: "CANCEL", label: "Cancel board request" },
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
  const mutation = useReviewBoard(board._id)
  const form = useForm<ReviewBoardFormValues, unknown, ReviewBoardInput>({
    resolver: zodResolver(reviewBoardSchema),
    defaultValues: { decision: null, note: "" },
  })

  const submit = form.handleSubmit((input) => {
    mutation.mutate(input, { onSuccess: onClose })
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
      <form className="space-y-4" onSubmit={submit}>
        <ScrollIndicator label="Review details" className="max-h-[70dvh]">
          <div className="space-y-4">
            <BoardDetailsAssets
              photos={board.photos ?? []}
              name={board.productType}
            />
            <BoardDetailsInformation board={board} title="Billboard Summary" />
            <Controller
              control={form.control}
              name="decision"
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
            {form.formState.errors.note && (
              <FieldError>{form.formState.errors.note.message}</FieldError>
            )}
            {mutation.error && (
              <FieldError>
                {mutation.error.message || "Could not submit the board review."}
              </FieldError>
            )}
          </div>
        </ScrollIndicator>
        <div className="flex justify-end gap-2 border-t pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={mutation.isPending}
          >
            Cancel
          </Button>
          <LoadingButton type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? "Submitting…" : "Done"}
          </LoadingButton>
        </div>
      </form>
    </DialogContent>
  )
}
