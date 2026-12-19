"use client"

import { Badge } from "@vaad/ui/components/badge"
import { Button } from "@vaad/ui/components/button"
import { ConfirmDialog } from "@vaad/ui/components/confirm-dialog"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@vaad/ui/components/tooltip"
import { CheckIcon, LoaderCircleIcon, Trash2Icon } from "lucide-react"
import { useState } from "react"

export function BoardDraftAction({
  hasDraft,
  isSyncing,
  disabled,
  onClear,
}: {
  hasDraft: boolean
  isSyncing: boolean
  disabled: boolean
  onClear: () => void
}) {
  const [open, setOpen] = useState(false)

  if (!hasDraft && !isSyncing) return null

  return (
    <div className="flex items-center gap-2">
      <span role="status" aria-live="polite">
        <Badge variant="secondary">
          {isSyncing ? (
            <LoaderCircleIcon className="animate-spin" />
          ) : (
            <CheckIcon className="text-success" />
          )}
          {isSyncing ? "Saving draft…" : "Draft saved"}
        </Badge>
      </span>
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Clear draft"
              disabled={disabled || isSyncing}
              onClick={() => setOpen(true)}
            />
          }
        >
          <Trash2Icon />
        </TooltipTrigger>
        <TooltipContent>Clear draft</TooltipContent>
      </Tooltip>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="Clear board draft?"
        description="This will permanently remove your saved draft and reset the form. This cannot be undone."
        confirmLabel="Clear draft"
        onConfirm={onClear}
      />
    </div>
  )
}
