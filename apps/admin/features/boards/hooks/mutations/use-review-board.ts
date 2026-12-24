"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"

import { boardsKeys } from "@/features/boards/constants/queries"
import type { ReviewBoardInput } from "@/features/boards/schemas/review-board"
import { reviewBoard } from "@/features/boards/services/api/board"

export function useReviewBoard(id: string) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (input: ReviewBoardInput) => reviewBoard(id, input),
    onSuccess: (board) => {
      client.setQueryData(boardsKeys.detail(id), board)
      void client.invalidateQueries({ queryKey: boardsKeys.all })
      toast.success("Board review submitted.")
    },
  })
}
