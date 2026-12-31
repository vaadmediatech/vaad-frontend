import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { BoardEditPayload } from "@vaad/board-management/schemas/edit-board"
import { toast } from "@vaad/ui/components/notify"
import { useRouter } from "next/navigation"

import { partnerRoutes } from "@/constants/navigation"

import { boardsKeys } from "../../constants/queries"
import { createBoard, deleteBoard, editBoard } from "../../services/api"

export function useCreateBoard() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: createBoard,
    onSuccess: () => {
      toast.success("Board submitted for approval.")
      void client.invalidateQueries({ queryKey: boardsKeys.all })
    },
  })
}
export function useEditBoard(id: string) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (changes: BoardEditPayload) => editBoard(id, changes),
    onSuccess: (board) => {
      client.setQueryData(boardsKeys.detail(id), board)
      void client.invalidateQueries({ queryKey: boardsKeys.all })
      toast.success("Board updated and sent for approval.")
    },
  })
}
export function useDeleteBoard(id: string) {
  const client = useQueryClient()
  const router = useRouter()
  return useMutation({
    mutationFn: () => deleteBoard(id),
    onSuccess: () => {
      toast.success("Board deleted.")
      router.replace(partnerRoutes.boards)
      client.removeQueries({ queryKey: boardsKeys.detail(id) })
      void client.invalidateQueries({ queryKey: boardsKeys.lists })
    },
  })
}
