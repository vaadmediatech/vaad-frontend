"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"
import { useRouter } from "next/navigation"

import { adminRoutes } from "@/constants/navigation"

import { watchBoardKeys } from "../../constants/queries"
import { deleteWatchCustomer, nudgeWatchCustomer } from "../../services/api"

export function useNudgeWatchCustomer(id: string) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: () => nudgeWatchCustomer(id),
    onSuccess: () => {
      toast.success("Customer reminder queued.")
      void client.invalidateQueries({ queryKey: watchBoardKeys.detail(id) })
    },
  })
}

export function useDeleteWatchCustomer(id: string) {
  const client = useQueryClient()
  const router = useRouter()
  return useMutation({
    mutationFn: () => deleteWatchCustomer(id),
    onSuccess: () => {
      toast.success("Customer removed from watch list.")
      router.replace(adminRoutes.watchBillboard)
      void client.invalidateQueries({
        queryKey: ["admin-watch-boards", "list"],
      })
      void client.invalidateQueries({ queryKey: watchBoardKeys.stats })
      void client.invalidateQueries({ queryKey: watchBoardKeys.filters })
      client.removeQueries({ queryKey: watchBoardKeys.detail(id) })
    },
  })
}
