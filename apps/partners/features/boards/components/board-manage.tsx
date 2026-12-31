"use client"
import { BoardDeleteDialog } from "@vaad/board-management/components/board-delete-dialog"
import { BoardEditDialog } from "@vaad/board-management/components/board-edit-dialog"
import type { Board } from "@vaad/board-management/types"
import { ManageCollapsible } from "@vaad/ui/components/manage-collapsible"
import { PencilIcon, Trash2Icon } from "lucide-react"
import { useState } from "react"

import { useRegistration } from "@/features/registration/hooks/queries/use-registration"

import {
  useDeleteBoard,
  useEditBoard,
} from "../hooks/mutations/use-board-mutations"
import { PartnerBoardFields } from "./partner-board-fields"

export type BoardManageProps = { board: Board }
export function BoardManage({ board }: BoardManageProps) {
  const [dialog, setDialog] = useState<"edit" | "delete" | null>(null)
  const edit = useEditBoard(board._id)
  const remove = useDeleteBoard(board._id)
  return (
    <aside className="min-w-0 rounded-lg border border-(--color-divider) bg-card p-4">
      <ManageCollapsible
        actions={[
          {
            id: "edit",
            label: "Edit Details",
            icon: <PencilIcon />,
            onSelect: () => setDialog("edit"),
          },
          {
            id: "delete",
            label: "Delete board",
            icon: <Trash2Icon />,
            onSelect: () => setDialog("delete"),
          },
        ]}
      />
      <BoardEditDialog
        board={board}
        open={dialog === "edit"}
        onOpenChange={(open) => setDialog(open ? "edit" : null)}
        description="Saving changes unpublishes this board and sends it back for approval."
        onSave={(changes) => edit.mutateAsync(changes)}
      >
        <EditFields board={board} />
      </BoardEditDialog>
      <BoardDeleteDialog
        board={board}
        open={dialog === "delete"}
        onOpenChange={(open) => setDialog(open ? "delete" : null)}
        onDelete={() => remove.mutateAsync()}
      />
    </aside>
  )
}
function EditFields({ board }: BoardManageProps) {
  const registration = useRegistration()
  const codes = Array.from(
    new Set([board.partnerId, ...(registration.data?.partnerCodes ?? [])])
  )
  return <PartnerBoardFields codes={codes} board={board} />
}
