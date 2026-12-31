"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { BoardEditPayload } from "@vaad/board-management/schemas/edit-board"
import { toast } from "@vaad/ui/components/notify"

import { boardsKeys } from "@/features/boards/constants/queries"
import { editBoard } from "@/features/boards/services/api/board"

export function useEditBoard(id: string) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (update: BoardEditPayload) => editBoard(id, update),
    onSuccess: (board) => {
      client.setQueryData(boardsKeys.detail(id), board)
      void client.invalidateQueries({ queryKey: boardsKeys.all })
      toast.success("Board updated.")
    },
  })
}
