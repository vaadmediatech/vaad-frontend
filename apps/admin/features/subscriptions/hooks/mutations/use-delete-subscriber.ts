"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"

import { subscriptionKeys } from "../../constants/queries"
import { deleteSubscriber } from "../../services/api"

export function useDeleteSubscriber(id: string) {
  const client = useQueryClient()

  return useMutation({
    mutationFn: () => deleteSubscriber(id),
    onSuccess: () => {
      toast.success("Subscriber deleted.")
      void client.invalidateQueries({ queryKey: subscriptionKeys.all })
    },
  })
}
