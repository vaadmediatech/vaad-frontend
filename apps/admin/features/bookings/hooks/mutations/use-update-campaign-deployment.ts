"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"

import { bookingKeys } from "@/features/bookings/constants/queries"
import { updateCampaignDeploymentStatus } from "@/features/bookings/services/api"
import type { CampaignDeploymentAction } from "@/features/bookings/types"

export function useUpdateCampaignDeployment(id: string) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (status: CampaignDeploymentAction) =>
      updateCampaignDeploymentStatus(id, status),
    onSuccess: (_response, status) => {
      toast.success(
        status === "LIVE" ? "Campaign is live" : "Campaign completed"
      )
      void client.invalidateQueries({ queryKey: bookingKeys.all })
    },
  })
}
