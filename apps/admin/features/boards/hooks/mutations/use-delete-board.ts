"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"
import { useRouter } from "next/navigation"

import { adminRoutes } from "@/constants/navigation"
import { boardsKeys } from "@/features/boards/constants/queries"
import { deleteBoard } from "@/features/boards/services/api/board"

export function useDeleteBoard(id: string) {
  const client = useQueryClient()
  const router = useRouter()
  return useMutation({
    mutationFn: () => deleteBoard(id),
    onSuccess: () => {
      toast.success("Board deleted.")
      router.replace(adminRoutes.boards)
      void client.invalidateQueries({ queryKey: ["boards", "list"] })
      void client.invalidateQueries({ queryKey: boardsKeys.stats })
      client.removeQueries({ queryKey: boardsKeys.detail(id) })
    },
  })
}
