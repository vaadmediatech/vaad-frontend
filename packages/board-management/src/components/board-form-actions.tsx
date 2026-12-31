"use client"

import { Button } from "@vaad/ui/components/button"
import { LoadingButton } from "@vaad/ui/components/loading-button"

export function BoardFormActions({
  step,
  submissionBlocked,
  pending,
  mediaBlocked,
  onBack,
  onCancel,
}: {
  submissionBlocked: boolean
  step: "details" | "media"
  pending: boolean
  mediaBlocked: boolean
  onBack: () => void
  onCancel: () => void
}) {
  return (
    <div className="sticky bottom-0 z-10 flex flex-wrap justify-end gap-2 border-t bg-card pt-4">
      <Button
        type="button"
        variant="outline"
        className="w-28 max-w-full"
        disabled={pending || mediaBlocked}
        onClick={step === "details" ? onCancel : onBack}
      >
        {step === "details" ? "Cancel" : "Back"}
      </Button>
      {step === "details" ? (
        <Button
          type="submit"
          className="w-28 max-w-full"
          disabled={pending || submissionBlocked}
        >
          Next
        </Button>
      ) : (
        <LoadingButton
          type="submit"
          className="w-28 max-w-full"
          pending={pending}
          loadingText="Saving…"
          disabled={mediaBlocked || submissionBlocked}
        >
          Finish
        </LoadingButton>
      )}
    </div>
  )
}
