"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import { boardsKeys } from "@/features/boards/constants/queries"
import { createBoard } from "@/features/boards/services/api/board"

export function useCreateBoard() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: createBoard,
    onSuccess: () =>
      void client.invalidateQueries({ queryKey: boardsKeys.all }),
  })
}
