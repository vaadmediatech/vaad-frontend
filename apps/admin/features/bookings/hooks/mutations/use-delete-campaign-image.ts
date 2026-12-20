"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"

import { bookingKeys } from "@/features/bookings/constants/queries"
import { deleteCampaignImage } from "@/features/bookings/services/api"

export function useDeleteCampaignImage(id: string) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (imageId: string) => deleteCampaignImage(id, imageId),
    onSuccess: (report) => {
      client.setQueryData(bookingKeys.report(id), report)
      toast.success("Campaign image deleted")
    },
  })
}
