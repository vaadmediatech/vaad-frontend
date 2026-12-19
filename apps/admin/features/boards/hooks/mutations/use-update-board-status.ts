"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { PaginatedResponse } from "@vaad/types"

import { boardsKeys } from "../../constants/queries"
import { updateBoardStatus } from "../../services/api/board"
import type { Board, BoardStatus } from "../../types"

export function useUpdateBoardStatus(id: string) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (status: BoardStatus) => updateBoardStatus(id, status),
    onSuccess: (board) => {
      client.setQueryData(boardsKeys.detail(id), board)
      client.setQueriesData<PaginatedResponse<Board>>(
        { queryKey: ["boards", "list"] },
        (data) =>
          data && {
            ...data,
            foundItems: data.foundItems.map((item) =>
              item._id === id ? board : item
            ),
          }
      )
      void client.invalidateQueries({ queryKey: boardsKeys.stats })
      void client.invalidateQueries({ queryKey: ["boards", "list"] })
    },
  })
}
