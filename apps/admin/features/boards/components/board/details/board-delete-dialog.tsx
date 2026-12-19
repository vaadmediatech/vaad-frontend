"use client"

import { ConfirmDialog } from "@vaad/ui/components/confirm-dialog"
import { Trash2Icon } from "lucide-react"

import { useDeleteBoard } from "@/features/boards/hooks/mutations/use-delete-board"
import type { Board } from "@/features/boards/types"

export function BoardDeleteDialog({
  board,
  open,
  onOpenChange,
}: {
  board: Board
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const mutation = useDeleteBoard(board._id)
  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Delete Board"
      icon={<Trash2Icon />}
      description={
        <span className="mx-auto block max-w-[22rem]">
          {`Are you sure you want to delete ${board.productType}? This will permanently remove ${board.productType} and all its uploaded assets.`}
        </span>
      }
      confirmLabel="Delete"
      onConfirm={async () => {
        await mutation.mutateAsync()
      }}
    />
  )
}
