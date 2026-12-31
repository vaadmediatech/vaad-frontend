"use client"

import { ConfirmDialog } from "@vaad/ui/components/confirm-dialog"
import { Trash2Icon } from "lucide-react"

import type { Board } from "../types"

export type BoardDeleteDialogProps = {
  onDelete: () => Promise<unknown>
  board: Board
  open: boolean
  onOpenChange: (open: boolean) => void
}
export function BoardDeleteDialog({
  board,
  open,
  onOpenChange,
  onDelete,
}: BoardDeleteDialogProps) {
  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Delete Board"
      icon={<Trash2Icon />}
      description={`Are you sure you want to delete ${board.productType}? This will permanently remove ${board.productType} and all its uploaded assets.`}
      confirmLabel="Delete"
      onConfirm={async () => {
        await onDelete()
      }}
    />
  )
}
