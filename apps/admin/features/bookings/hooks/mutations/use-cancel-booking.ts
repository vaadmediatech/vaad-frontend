"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"

import { bookingKeys } from "@/features/bookings/constants/queries"
import { cancelBooking } from "@/features/bookings/services/api"
import type { CancelBookingInput } from "@/features/bookings/types"

export function useCancelBooking(id: string) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (input: CancelBookingInput) => cancelBooking(id, input),
    onSuccess: (booking) => {
      client.setQueryData(bookingKeys.detail(id), booking)
      void client.invalidateQueries({ queryKey: bookingKeys.all })
      toast.success("Booking cancelled.")
    },
  })
}
