"use client"

import { Button } from "@vaad/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@vaad/ui/components/dialog"
import { Label } from "@vaad/ui/components/label"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import { Textarea } from "@vaad/ui/components/textarea"
import { useState } from "react"

export function PartnerDeclineDialog({
  open,
  onOpenChange,
  hasRejectedDocument,
  pending,
  onDecline,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  hasRejectedDocument: boolean
  pending: boolean
  onDecline: (note?: string) => Promise<void>
}) {
  const [note, setNote] = useState("")
  const [error, setError] = useState("")
  async function submit() {
    if (!hasRejectedDocument && !note.trim()) {
      setError("Enter a reason for declining this application.")
      return
    }
    try {
      await onDecline(note.trim() || undefined)
      setNote("")
      setError("")
      onOpenChange(false)
    } catch {
      // The API client reports request errors.
    }
  }
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!pending) {
          if (!next) {
            setNote("")
            setError("")
          }
          onOpenChange(next)
        }
      }}
    >
      <DialogContent variant="form">
        <DialogHeader>
          <DialogTitle>Decline application</DialogTitle>
          <DialogDescription>
            Tell the partner why their application was declined. Reasons from
            rejected documents will also be sent.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-2">
          <Label htmlFor="decline-note">Reason</Label>
          <Textarea
            id="decline-note"
            value={note}
            maxLength={1000}
            onChange={(event) => {
              setNote(event.target.value)
              setError("")
            }}
            aria-invalid={!!error}
          />
          {error && <p className="text-sm text-destructive">{error}</p>}
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            disabled={pending}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <LoadingButton
            variant="destructive"
            pending={pending}
            onClick={() => void submit()}
          >
            Decline application
          </LoadingButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
