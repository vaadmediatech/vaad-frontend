"use client"

import { ManageCollapsible } from "@vaad/ui/components/manage-collapsible"
import {
  PencilIcon,
  RefreshCwIcon,
  ScanEyeIcon,
  Trash2Icon,
} from "lucide-react"
import { useState } from "react"

import type { Board } from "@/features/boards/types"

import { BoardDeleteDialog } from "./board-delete-dialog"
import { BoardEditDialog } from "./board-edit-dialog"
import { BoardReviewDialog } from "./board-review-dialog"
import { BoardStatusDialog } from "./board-status-dialog"

export function BoardDetailsManage({ board }: { board: Board }) {
  const [editOpen, setEditOpen] = useState(false)
  const [statusOpen, setStatusOpen] = useState(false)
  const [reviewOpen, setReviewOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)

  return (
    <aside className="min-w-0 rounded-lg border border-(--color-divider) bg-card p-4">
      <ManageCollapsible
        actions={[
          {
            id: "edit",
            label: "Edit Details",
            icon: <PencilIcon />,
            onSelect: () => setEditOpen(true),
          },
          ...(board.approvalStatus === "Approved"
            ? [
                {
                  id: "status",
                  label: "Update status",
                  icon: <RefreshCwIcon />,
                  onSelect: () => setStatusOpen(true),
                },
              ]
            : []),
          ...(board.approvalStatus === "Pending"
            ? [
                {
                  id: "review",
                  label: "Review board",
                  icon: <ScanEyeIcon />,
                  onSelect: () => setReviewOpen(true),
                },
              ]
            : []),
          {
            id: "delete",
            label: "Delete board",
            icon: <Trash2Icon />,
            onSelect: () => setDeleteOpen(true),
          },
        ]}
      />
      <BoardStatusDialog
        board={board}
        open={statusOpen}
        onOpenChange={setStatusOpen}
      />
      <BoardDeleteDialog
        board={board}
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
      />
      <BoardReviewDialog
        board={board}
        open={reviewOpen}
        onOpenChange={setReviewOpen}
      />
      <BoardEditDialog
        board={board}
        open={editOpen}
        onOpenChange={setEditOpen}
      />
    </aside>
  )
}
