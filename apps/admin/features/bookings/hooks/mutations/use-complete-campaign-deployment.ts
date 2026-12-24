"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"

import { bookingKeys } from "@/features/bookings/constants/queries"
import { completeCampaignDeployment } from "@/features/bookings/services/api"

export function useCompleteCampaignDeployment(id: string) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: () => completeCampaignDeployment(id),
    onSuccess: () => {
      toast.success("Deployment stage completed.")
      void client.invalidateQueries({ queryKey: bookingKeys.detail(id) })
      void client.invalidateQueries({ queryKey: bookingKeys.all })
    },
  })
}
