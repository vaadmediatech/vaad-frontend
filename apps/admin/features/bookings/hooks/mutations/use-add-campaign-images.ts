"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"

import { bookingKeys } from "@/features/bookings/constants/queries"
import { addCampaignImages } from "@/features/bookings/services/api"

export function useAddCampaignImages(id: string) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (input: { images: string[]; note?: string }) =>
      addCampaignImages(id, input),
    onSuccess: (report) => {
      client.setQueryData(bookingKeys.report(id), report)
      void client.invalidateQueries({ queryKey: bookingKeys.detail(id) })
      toast.success("Campaign images added")
    },
  })
}
